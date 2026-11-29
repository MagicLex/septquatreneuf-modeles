"""data/fiscalite.js is exactly what the pinned OpenFisca-France run produces."""
import tempfile
from pathlib import Path

import chiffrer


def test_sortie_a_jour(monkeypatch):
    with tempfile.TemporaryDirectory() as d:
        sortie = Path(d) / "fiscalite.js"
        monkeypatch.setattr(chiffrer, "SORTIE", sortie)
        chiffrer.main()
        assert sortie.read_text() == (chiffrer.RACINE / "data" / "fiscalite.js").read_text()


def test_aah_meme_gain_pour_tous_les_allocataires():
    ecarts = [chiffrer.aah_mensuelle(1600, r) - chiffrer.aah_mensuelle(1033.32, r) for r in (0, 300, 700)]
    assert max(ecarts) - min(ecarts) < 0.01
    assert abs(chiffrer.aah_mensuelle(1033.32, 0) - 1033.32) < 0.01


def test_cellules_encadrent_impot_bareme_dgfip():
    """DGFiP's mean tax at the scale per decile lies between the cells' 1,5-part and 2,2-part foyers (7th to 9th deciles)."""
    import json
    e = json.loads(chiffrer.ENTREES.read_text())
    ir, parts = e["ir2025"], e["partsParFoyer"]
    for c in ir["cellules"][6:9]:
        bornes = []
        for n in (parts["bas"], parts["haut"]):
            revenuPart = max(c["rfrParPart"] - c["horsBareme"] / ir["tauxPfu"] / n, 0.0)
            bornes.append(n * chiffrer.impot_bareme(chiffrer.TBS, revenuPart))
        assert bornes[0] <= c["impotBareme"] <= bornes[1], (c["nom"], bornes, c["impotBareme"])


def test_bareme_14_tranches_a_100000_euros():
    """Hand check of the I-CF748 scale on 100 000 € for one part: 30 311,65 €, against 24 800,50 € under 2025 law."""
    import json
    b = json.loads(chiffrer.ENTREES.read_text())["ir14Tranches"]
    reforme = chiffrer.bareme_ir(b["seuils"], b["taux"])
    assert abs(chiffrer.impot_bareme(reforme, 100000) - 30311.65) <= 1
    assert abs(chiffrer.impot_bareme(chiffrer.TBS, 100000) - 24800.50) <= 1


def test_hors_bareme_croissant_par_decile():
    """DGFiP n° 53 table 2: mean tax outside the scale rises with every decile. Deciles 1 to 4 once held the scale column."""
    import json
    cellules = json.loads(chiffrer.ENTREES.read_text())["ir2025"]["cellules"]
    valeurs = [c["horsBareme"] for c in cellules]
    assert valeurs == sorted(valeurs), valeurs


def test_part_pleine_2e_enfant_cas_type():
    """Couple with 2 children: 3 parts today, 3,5 under the reform; the added half part is capped (2025: 1 807 €)."""
    reforme = chiffrer.part_deuxieme_enfant()
    assert float(chiffrer.foyer(chiffrer.TBS, 100000, 2, True).calculate("nbptr", chiffrer.AN)[0]) == 3.0
    assert float(chiffrer.foyer(reforme, 100000, 2, True).calculate("nbptr", chiffrer.AN)[0]) == 3.5
    gain = chiffrer.ir_foyer(chiffrer.TBS, 200000, 2, True) - chiffrer.ir_foyer(reforme, 200000, 2, True)
    assert abs(gain - 1807) < 1


def test_qf_cellule_retrouve_le_cout_igf():
    """The bisection finds the couple income whose 2-child quotient familial saves the IGF mean (5 411 M€ / 2 736 021 foyers, 2018)."""
    cout = 5411e6 / 2736021
    revenu = chiffrer.revenu_pour_cout_qf(cout, 2, "2018")
    gain = chiffrer.ir_foyer(chiffrer.TBS, revenu, 0, True, an="2018") - chiffrer.ir_foyer(chiffrer.TBS, revenu, 2, True, an="2018")
    assert abs(gain - cout) < 5


def test_moins_30_impot_cas_type_2023():
    """Single declarant aged 25, 30 000 € of taxable salary in 2023: 27 000 € after the 10 % deduction,
    11 % from 11 294 € gives 1 727,66 €, minus the decote (873 € - 45,25 % x 1 727,66 € = 91,23 €): 1 637 €."""
    assert abs(chiffrer.ir_foyer(chiffrer.TBS, 30000, naissance="1998-01-01", an="2023") - 1637) <= 1


def test_af_part_entre_bornes():
    import json
    e = json.loads(chiffrer.ENTREES.read_text())
    af = chiffrer.af_francais(e)
    assert 0 < af["bas"] < af["haut"] < e["allocationsFamiliales"]["depenses2024"] / 1e9
    assert abs(af["partMixte"] - 87936 / (87936 + 94547)) < 1e-12


def _entrees():
    import json
    return json.loads(chiffrer.ENTREES.read_text())


def test_accise_nulle_a_taux_inchanges():
    e = _entrees()
    for s in e["acciseElectricite"]["segments"]:
        s["tauxNfp"] = s["tauxEnVigueur"]
    assert chiffrer.accise_electricite(e) == {"bas": 0.0, "central": 0.0, "haut": 0.0}


def test_isf_2017_retrouve_le_brut_de_la_cour():
    """The 2017 scale on the DGFiP brackets gives the 2017 gross ISF (6,4 Md€, Cour des comptes) within 5 %."""
    e = _entrees()
    brut = chiffrer.isf_climat(e, e["revalorisation"])["brut2017Modele"]
    assert abs(brut / e["isf"]["brut2017"] - 1) < 0.05


def test_heritages_ajustes_aux_ancres_du_tresor():
    """Fitted distribution: 24 % of heirs above the 100 000 € allowance, and current-law duties within 15 %
    of the Trésor's 7,1 Md€ before calibration."""
    e = _entrees()
    s = e["successions"]
    for alpha in chiffrer.indices_pareto(s).values():
        points, heritiers = chiffrer.heritages(s, alpha)
        assert abs(sum(w for x, w in points if x > s["abattement"]) - s["partImposes"]) < 1e-3
        actuel = chiffrer.droits(points, heritiers, s["abattement"], s["baremeActuel"])
        assert abs(actuel / s["droitsEnfants2018"] - 1) < 0.15


def test_indices_pareto_des_quantiles_cae():
    """CAE Focus 77, tables 2 and 3: DMTG 2010, 0,1 % at 1 243 896 €, mean above 4 010 991 €, index 1,4495;
    ISF 2017 heirs, 1 267 692 € and 3 087 108 €, index 1,6968. The tail mean comes back from each index."""
    s = _entrees()["successions"]
    a = chiffrer.indices_pareto(s)
    assert round(a["haut"], 4) == 1.4495 and round(a["bas"], 4) == 1.6968
    for k, q in (("haut", "dmtg2010"), ("bas", "heritiersIsf2017")):
        x = s["quantilesCae"][q]
        assert abs(x["seuil"] * a[k] / (a[k] - 1) - x["moyenneAuDela"]) < 1


def test_bareme_successions_nfp_cas_type():
    """I-2677: an heir receiving 500 000 € pays on 380 000 €: 2 000 + 3 003 + 4 842 + 11 688 + 30 090 + 18 462 = 70 085 €,
    against 403,60 + 403,70 + 573,45 + 76 813,60 = 78 194,35 € today on 400 000 €."""
    s = _entrees()["successions"]
    assert abs(chiffrer.bareme_progressif(380000, s["nfp"]["bareme"]) - 70085) < 1
    assert abs(chiffrer.bareme_progressif(400000, s["baremeActuel"]) - 78194.35) < 0.01


def test_cvae_nulle_a_trajectoire_inchangee_et_sans_impot_sur_les_societes():
    """r7: the range is the yield path only; the corporate tax effect stays outside it."""
    e = _entrees()
    c = chiffrer.cvae(e)
    assert (c["bas"], c["haut"]) == tuple(sorted((e["cvae"]["rendement2025"] / 1e9, e["cvae"]["rendement2027"] / 1e9)))
    e["cvae"]["trajectoireRn2027"] = e["cvae"]["rendement2027"]
    assert chiffrer.cvae(e)["central"] == 0.0


def test_dutreil_droits_restants_sous_un_tiers_de_la_depense():
    """The duty left on the taxed quarter is below a third of the 75 % exemption: the scale's low brackets
    fall on the quarter first. The Cour des comptes ratios (2023, 2024) reproduce it."""
    e = _entrees()
    assert all(0.25 < r < 1 / 3 for r in chiffrer.dutreil(e, e["revalorisation"])["ratios"])


def test_demi_part_veuve_cas_type():
    """A widow living alone with a 40 000 € pension saves the full cap of art. 197 for this half part;
    at 15 000 € she pays no tax and gains nothing."""
    plafond = chiffrer.TBS.parameters(chiffrer.INSTANT).impot_revenu.calcul_impot_revenu.plaf_qf.plafond_avantages_procures_par_demi_part.celib
    assert abs(chiffrer.gain_demi_part(40_000) - plafond) <= 1
    assert chiffrer.gain_demi_part(15_000) == 0


def test_demi_part_veuves_nouveaux_beneficiaires_bornes():
    """r9: both ends subtract current beneficiaries; the high end stays within the widowed with a child,
    and the mean gains lie under the cap of the half part."""
    e = _entrees()
    v = e["demiPartVeuves"]
    d = chiffrer.demi_part_veuves(e, e["revalorisation"])
    assert 0 < d["nouveauxBas"] < d["nouveauxHaut"] <= d["avecEnfant"]["bas"]
    assert d["nouveauxHaut"] <= v["avant2009"]["menages2007"] - v["beneficiaires2027"]
    assert 0 < d["gainBas"] < d["gainHaut"] < d["plafond"]


def test_taux_secu_deplafonnes_retrouvent_les_taux_legaux():
    """Above the PSS only the uncapped rates remain: health 13 %, old age 2,02 % and 0,40 %, family 5,25 %."""
    pss = 47100 / 12
    assert abs(chiffrer.taux_secu(2 * pss, chiffrer.SECU_DEPLAFONNEES) - (0.13 + 0.0202 + 0.004 + 0.0525)) < 0.001
    assert abs(chiffrer.taux_secu(0.5 * pss, chiffrer.SECU_PLAFONNEES) - (0.0855 + 0.069)) < 0.001


def test_partage_valeur_net_sous_le_brut():
    e = _entrees()
    p = e["partageValeur"]
    assert chiffrer.partage_valeur(e)["haut"] <= sum(p["brutes2027"].values()) / 1e9


def test_surcotisation_pareto_retrouve_le_9e_decile_insee():
    """The tail fitted on the 2025 P95 and P99 gives the published D9 within 2 %."""
    e = _entrees()
    s = chiffrer.surcotisation(e)
    assert abs(s["d9Pareto"] / e["surcotisation"]["d9"] - 1) < 0.02
    assert 0 < s["bas"] < s["haut"]


def test_csg_progressive_cas_type_et_rendement_ccss():
    """30 000 € of gross pay: 1 454 € under the scale against 2 712 € today. Current law on the BTS 2023
    persons, turned from net to gross pay, reproduces the CCSS 2023 salaried CSG within 6 % (the CCSS base
    also holds employee savings and employer health and provident contributions, outside BTS pay)."""
    e = _entrees()
    c = chiffrer.csg_progressive(e, chiffrer.surcotisation(e)["alpha"])
    assert e["csgProgressive"]["casTypeBrut"] == 30000
    assert round(c["casType"]) == 1454 and round(c["casTypeActuel"]) == 2712
    assert -0.06 < c["modele2023"] / c["ccss2023"] - 1 < 0
    assert c["bas"] < c["haut"] < 0


def test_brut_depuis_net_retrouve_le_net_openfisca():
    """The inversion returns the gross pay whose OpenFisca net is the input, within 0,5 %."""
    brut = chiffrer.brut_depuis_net([25000.0])[0]
    individu = {"salaire_de_base": {"2025-06": brut / 12}, "categorie_salarie": {"2025-06": "prive_non_cadre"},
                "effectif_entreprise": {"2025-06": 250}, "contrat_de_travail": {"2025-06": "temps_plein"}}
    net = 12 * float(chiffrer.simuler(chiffrer.TBS, individu).calculate("salaire_net", "2025-06")[0])
    assert abs(net / 25000 - 1) < 0.005


def test_dividendes_bornes():
    e = _entrees()
    d = chiffrer.dividendes_cotisations(e, e["revalorisation"])
    assert 0 < d["bas"] < d["haut"] and d["tauxBas"] < d["tauxHaut"]


def test_bandes_rfr_reproduisent_le_taux_csg_retraite_openfisca():
    """The band and half-part rule PPL 3252 shares with the CSG on pensions: fed OpenFisca's current pension
    thresholds, taux_par_rfr returns OpenFisca's own rate on a grid of RFR and parts (design r2)."""
    from openfisca_core.simulation_builder import SimulationBuilder
    p = chiffrer.TBS.parameters("2025-12-01").prelevements_sociaux.contributions_sociales.csg.remplacement.pensions_retraite_invalidite.deductible
    attendu = {"exonere": 0.0, "taux_reduit": float(p.taux_reduit), "taux_intermediaire": float(p.taux_median), "taux_plein": float(p.taux_plein)}
    bandes = chiffrer.bandes_csg_retraite("2025-12-01")
    for parts in (1, 1.5, 2, 3, 4):
        for rfr in range(0, 60001, 2000):
            case = {"individus": {"a": {"date_naissance": {"ETERNITY": "1950-01-01"}, "retraite_brute": {"2025-12": 1000.0}}},
                    "foyers_fiscaux": {"f": {"declarants": ["a"], "rfr": {"2023": float(rfr)}, "nbptr": {"2023": parts}}},
                    "menages": {"m": {"personne_de_reference": ["a"]}}, "familles": {"x": {"parents": ["a"]}}}
            taux = -float(SimulationBuilder().build_from_entities(chiffrer.TBS, case).calculate("csg_deductible_retraite", "2025-12")[0]) / 1000
            assert abs(taux - attendu[chiffrer.taux_par_rfr(rfr, parts, bandes)]) < 1e-9, (parts, rfr)


def test_csg_ps_a_taux_plat_ne_change_rien():
    """With every PPL 3252 band at 9,2 %, the change is 0: the L. 136-1-1 deduction applies alike to both rates."""
    e = _entrees()
    e["partis"]["ps"]["csgBandes"] = [[s, e["csgProgressive"]["tauxActivite"]] for s, _ in e["partis"]["ps"]["csgBandes"]]
    d = chiffrer.csg_rfr_ps(e)
    assert abs(d["bas"]) < 1e-12 and abs(d["haut"]) < 1e-12


def test_cotisation_pss_a_4_plafonds_dans_la_masse_de_la_surcotisation():
    """The BTS persons give a pay mass above 4 PSS inside the surcharge line's Pareto masses (low and high)."""
    e = _entrees()
    s = chiffrer.surcotisation(e)
    taux = e["surcotisation"]["tauxEmployeur"] + e["surcotisation"]["tauxSalarie"]
    masse = chiffrer.cotisation_pss(e, s["alpha"], 4, 1.0)["masse"] / 1e9
    assert s["bas"] / taux <= masse <= s["haut"] / taux


def test_gel_du_bareme_modem_pres_du_chiffre_du_gouvernement():
    """The PLF 2027 indexation (2,1 %) costs 4,2 Md€ against a freeze (Sénat, rapport n° 156): the cells'
    high bound is within 5 % of it."""
    e = _entrees()
    rev = e["revalorisation"]
    haut = chiffrer.ir_gel_modem(e)["haut"] * rev["prix2026"] * rev["prix2027"]
    assert abs(haut * 1e9 / e["partis"]["modem"]["coutIndexationGouvernement2027"] - 1) < 0.05


def test_tva_taux_reduit_modem_egale_la_perte_rn_fois_34_sur_55():
    """Per post, the 5,5 % to 2,1 % loss is the RN 5,5 % to 0 % loss × 3,4/5,5, so the low bound is the RN categories
    plus the protections share, × 3,4/5,5. A 5,5 % target gives 0. bas < haut < RN haut."""
    e = _entrees()
    rev = e["revalorisation"]
    m, t = e["partis"]["modem"]["tvaTauxReduit"], e["tvaEssentiels"]
    rn = chiffrer.tva_essentiels(e, rev)
    montant = chiffrer.montants_essentiels(e, rev)
    protections = montant("121325") * t["hygiene"]["partProtectionsDans121325"] / (1 + m["avant"]) * m["avant"]
    d = chiffrer.tva_taux_reduit_modem(e, rev)
    ratio = (m["avant"] - m["apres"]) / m["avant"]
    assert abs(d["bas"] - (sum(rn["categories"].values()) + protections) * ratio) < 1e-12
    assert d["bas"] < d["haut"] < rn["siEnVigueur"]["haut"]
    m["apres"] = m["avant"]
    zero = chiffrer.tva_taux_reduit_modem(e, rev)
    assert zero["bas"] == 0 and zero["haut"] == 0


def test_successions_rn_immobilier_bornes_de_la_part_immobiliere():
    """No real estate gives current law (cost 0). All real estate, exemption per heir, equals an allowance raised by
    the exemption in the June 2024 droits()."""
    e = _entrees()
    rev, s = e["revalorisation"], e["successions"]
    r = e["partis"]["rn"]["successionsImmobilier"]
    zero = chiffrer.successions_rn_immobilier(e, rev, part=lambda x: 0.0)
    assert abs(zero["bas"]) < 1e-12 and abs(zero["haut"]) < 1e-12
    tout = chiffrer.successions_rn_immobilier(e, rev, part=lambda x: 1.0)["haut"]
    portage = s["successions2024"] / s["droitsTotal2018"] * rev["prix2025"] * rev["prix2026"] * rev["prix2027"] / 1e9
    attendu = []
    for alpha in chiffrer.indices_pareto(s).values():
        points, heritiers = chiffrer.heritages(s, alpha)
        actuel = chiffrer.droits(points, heritiers, s["abattement"], s["baremeActuel"])
        k = s["droitsEnfants2018"] / actuel * portage
        attendu.append(k * (actuel - chiffrer.droits(points, heritiers, s["abattement"] + r["exoneration"], s["baremeActuel"])))
    assert abs(tout - max(attendu)) < 1e-9


def test_part_immobilier_suit_les_bandes_insee():
    bandes = _entrees()["partis"]["rn"]["successionsImmobilier"]["partImmobilier"]["bandes"]
    for w, rp, aut in bandes:
        assert abs(chiffrer.part_immobilier(bandes, w) - (rp + aut) / 100) < 1e-12
    assert chiffrer.part_immobilier(bandes, 1e9) == (bandes[-1][1] + bandes[-1][2]) / 100


def test_ir_moins_30_plafond_entre_zero_et_sans_plafond():
    """A ceiling above every bracket gives the June 2024 line; a zero ceiling gives 0."""
    e = _entrees()
    sans = chiffrer.ir_moins_30(e)
    e["partis"]["rn"]["irMoins30"]["plafondSmic"] = 1e6
    haut = chiffrer.ir_moins_30_plafond(e)
    assert abs(haut["bas"] - sans["bas"]) < 1e-9 and abs(haut["haut"] - sans["haut"]) < 1e-9
    e["partis"]["rn"]["irMoins30"]["plafondSmic"] = 0
    nul = chiffrer.ir_moins_30_plafond(e)
    assert nul["bas"] == 0 and nul["haut"] == 0


def test_smic_2023_brut_au_taux_legal():
    """January 2023: 11,27 € an hour (décret n° 2022-1608) over 151,67 hours; May: 11,52 €."""
    p = chiffrer.TBS.parameters.marche_travail.salaire_minimum.smic
    assert float(p.smic_b_horaire("2023-01-01")) == 11.27 and float(p.smic_b_horaire("2023-05-01")) == 11.52
    assert 12 * 11.27 * 151.67 * 0.7 < chiffrer.smic_imposable_annuel("2023") < 12 * 11.52 * 151.67


def test_soignants_cumul_reproduit_les_medecins_de_juin_2024():
    """The June 2024 doctors' count and mean BNC through the new arguments give the June 2024 figure."""
    e = _entrees()
    rev, m = e["revalorisation"], e["medecinsCumul"]
    a, b = chiffrer.medecins_cumul(e, rev), chiffrer.medecins_cumul(e, rev, m["nombre"], m["bncMoyen"] * rev["prix2025"])
    assert a == b


def test_lignes_partis_portent_une_mesure_ou_une_raison():
    e = _entrees()
    sortie = (chiffrer.RACINE / "data" / "fiscalite.js").read_text()
    for l in e["partis"]["lignes"]:
        assert ("mesure" in l) != ("hors" in l), l["cle"]
        if "mesure" in l:
            assert f'"{l["mesure"]}": {{' in sortie and l["source"] in e["sources"], l["cle"]
