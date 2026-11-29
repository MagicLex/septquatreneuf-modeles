#!/bin/sh
# R1 (design drift-r2): the Kim-Fording median of models/derive.js against manifestoR's
# median_voter_single (CRAN 1.6.1, McDonald adjustment), on ParlGov's French elections.
# Needs node and docker. Run from modeles/: sh derive/r1.sh ; prints date,kf for test/derive.test.js.
set -eu
B=derive/brut/r1
mkdir -p "$B/src"
node -e '
import("./data/derive.js").then(({ DERIVE }) => {
  const rows = ["date,party,pos,share"];
  for (const e of DERIVE.series.FRA) for (const p of e.partis) if (p.pos != null) rows.push([e.date, String(p.id), p.pos, p.part].join(","));
  require("fs").writeFileSync("derive/brut/r1/fra.csv", rows.join("\n"));
});'
curl -sL -o "$B/mr.tar.gz" https://cran.r-project.org/src/contrib/Archive/manifestoR/manifestoR_1.6.1.tar.gz
tar -xzf "$B/mr.tar.gz" -C "$B/src"
sed -n '/^lag_fill <- function/,/^#. Compute year/p' "$B/src/manifestoR/R/dataset.R" | sed '$d' > "$B/mv.R"
cat > "$B/run.R" <<'R'
install.packages("dplyr", quiet = TRUE)
suppressMessages(library(dplyr))
source("/w/mv.R")
d <- read.csv("/w/fra.csv", colClasses = c("character", "character", "numeric", "numeric"))
for (e in split(d, d$date)) cat(e$date[1], ",", sprintf("%.10f", median_voter_single(e$pos, e$share, adjusted = TRUE, scalemin = 0, scalemax = 10)), "\n", sep = "")
R
docker run --rm -v "$PWD/$B:/w" rocker/r-ver:4.4.1 Rscript /w/run.R 2>/dev/null
