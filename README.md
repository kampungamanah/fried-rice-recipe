[![make.fun](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![Rank](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/kampungamanah/fried-rice-recipe/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![Reward](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/kampungamanah/fried-rice-recipe/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)

# Gochujang-Honey Chicken Fried Rice

Entry for the make.fun bounty **The Seriously Upgraded Fried Rice Recipe**
($2, one complete recipe judged by an AI food editor on flavour, inventiveness
and beginner clarity).

## The recipe

A plain bowl of cold day-old jasmine rice, lifted by a gochujang-honey sauce,
crispy garlic chips fried first and saved for the finish, chicken seared hard
for wok char, egg scrambled into ribbons, and lime zest folded in off the heat.
The upgrade is in the technique as much as the sauce: the rice is pressed flat
and left to char, and the sauce hits the hot wok wall so it caramelises instead
of soaking the grains.

`main.ts` writes the full recipe — exact amounts for sauce, protein, vegetables,
egg and aromatics; six timed steps with heat levels; two variations (prawns, or
smoked tofu for a vegetarian version); and three tips for grains that stay
separate, smoky and never soggy — to `/output/entry.txt`.

## Run it

```sh
node main.ts   # Node 22+
```

Output: 983 characters (gate is 1–1000), deterministic — byte-identical on
every run, with a built-in guard that refuses to write an out-of-range entry.
