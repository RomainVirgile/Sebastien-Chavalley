/* ==========================================================================
   YOUR COLLECTIONS  –  this is the file to edit for your own sculptures.

   Each collection (a year, or a group of years) has a list of works,
   and each work is ONE line:
     { image: "01.jpg", title: "…", material: "…", price: 280 },

   • folder   → the same folder name in originals/ and images/
   • image    → the file name of your ORIGINAL photo in originals/<folder>/
       e.g. folder "2026" + image "01.jpg"  →  originals/2026/01.jpg
       The website itself uses the small versions that
       tools/optimize_images.py creates in images/<folder>/thumb and /full.
   • label    → the title shown on the orange bar (e.g. "2026" or "2020–2021")
   • open     → true: gallery is open when the page loads.
                false: closed, and its pictures are only loaded when a visitor
                opens it (keeps the first page light).
   • To use your own photo: put it in originals/<folder>/, write its file name
     on a line below, then run:  python3 tools/optimize_images.py
   • To add or remove a sculpture: copy or delete a line.
   • In a grouped collection, add  year: 2021  to a line to show that year in
     the fullscreen view (otherwise the collection label is shown).
   • price is in CHF; leave it out (or use 0) to hide the price.
   ========================================================================== */

const COLLECTIONS = [
  {
    label: "2026",
    folder: "2026",
    open: true,
    works: [
      { image: "2026_sans-titre_1.jpg", title: "sans titre", price: 350 },
      { image: "2026_sans-titre_2.jpg", title: "sans titre", price: 400 },
      { image: "2026_sans-titre_3.jpg", title: "sans titre", price: 450 },
      { image: "2026_sans-titre_4.jpg", title: "sans titre", price: 650 },
      { image: "2026_sans-titre_5.jpg", title: "sans titre", price: 650 },
      { image: "2026_sans-titre_6.jpg", title: "sans titre", price: 650 },
      { image: "2026_sans-titre_7.jpg", title: "sans titre", price: 800 },
    ],
  },
  {
    label: "2025",
    folder: "2025",
    open: true,
    works: [
      { image: "2025_sans-titre_1.jpg", title: "sans titre", price: 200 },
      { image: "2025_sans-titre_2.jpg", title: "sans titre", price: 250 },
      { image: "2025_sans-titre_3.jpg", title: "sans titre", price: 250 },
      { image: "2025_sans-titre_4.jpg", title: "sans titre", price: 350 },
      { image: "2025_sans-titre_5.jpg", title: "sans titre", price: 350 },
      { image: "2025_sans-titre_6.jpg", title: "sans titre", price: 350 },
      { image: "2025_sans-titre_7.jpg", title: "sans titre", price: 400 },
      { image: "2025_sans-titre_8.jpg", title: "sans titre", price: 550 },
      { image: "2025_sans-titre_9.jpg", title: "sans titre", price: 550 },
      { image: "2025_sans-titre_10.jpg", title: "sans titre", price: 600 },
      { image: "2025_sans-titre_11.jpg", title: "sans titre", price: 700 },
    ],
  },
  {
    label: "2024",
    folder: "2024",
    open: false,
    works: [
      { image: "2024_sans-titre_1.jpg", title: "sans titre", price: 150 },
      { image: "2024_sans-titre_2.jpg", title: "sans titre", price: 250 },
      { image: "2024_sans-titre_3.jpg", title: "sans titre", price: 350 },
      { image: "2024_sans-titre_4.jpg", title: "sans titre", price: 350 },
      { image: "2024_sans-titre_5.jpg", title: "sans titre", price: 400 },
      { image: "2024_sans-titre_6.jpg", title: "sans titre", price: 400 },
      { image: "2024_sans-titre_7.jpg", title: "sans titre", price: 450 },
      { image: "2024_sans-titre_8.jpg", title: "sans titre", price: 450 },
      { image: "2024_sans-titre_9.jpg", title: "sans titre", price: 550 },
      { image: "2024_sans-titre_10.jpg", title: "sans titre", price: 550 },
      { image: "2024_sans-titre_11.jpg", title: "sans titre", price: 550 },
    ],
  },
  {
    label: "2023",
    folder: "2023",
    open: false,
    works: [
      { image: "2023_sans-titre_1.jpg", title: "sans titre", price: 220 },
      { image: "2023_sans-titre_2.jpg", title: "sans titre", price: 340 },
      { image: "2023_sans-titre_3.jpg", title: "sans titre", price: 340 },
      { image: "2023_sans-titre_4.jpg", title: "sans titre", price: 340 },
      { image: "2023_sans-titre_5.jpg", title: "sans titre", price: 000 },
      { image: "2023_sans-titre_6.jpg", title: "sans titre", price: 2380 },
      { image: "2023_sans-titre_7.jpg", title: "sans titre", price: 340 },
      { image: "2023_sans-titre_8.jpg", title: "sans titre", price: 340 },
      { image: "2023_sans-titre_9.jpg", title: "sans titre", price: 340 },
      { image: "2023_sans-titre_10.jpg", title: "sans titre", price: 340 },
      { image: "2023_sans-titre_11.jpg", title: "sans titre", price: 340 },
      { image: "2023_sans-titre_12.jpg", title: "sans titre", price: 340 },
      { image: "2023_sans-titre_13.jpg", title: "sans titre", price: 340 },
      { image: "2023_sans-titre_14.jpg", title: "sans titre", price: 450 },
      { image: "2023_sans-titre_15.jpg", title: "sans titre", price: 550 },
      { image: "2023_sans-titre_16.jpg", title: "sans titre", price: 450 },
      { image: "2023_sans-titre_17.jpg", title: "sans titre", price: 550 },
      { image: "2023_sans-titre_18.jpg", title: "sans titre", price: 550 },
    ],
  },
  {
    label: "2022",
    folder: "2022",
    open: false,
    works: [
      { image: "2022_sans-titre_1.jpg", title: "sans titre", price: 150 },
      { image: "2022_sans-titre_2.jpg", title: "sans titre", price: 150 },
      { image: "2022_sans-titre_3.jpg", title: "sans titre", price: 200 },
      { image: "2022_sans-titre_4.jpg", title: "sans titre", price: 200 },
      { image: "2022_sans-titre_5.jpg", title: "sans titre", price: 250 },
      { image: "2022_sans-titre_6.jpg", title: "sans titre", price: 300 },
      { image: "2022_sans-titre_7.jpg", title: "sans titre", price: 300 },
      { image: "2022_sans-titre_8.jpg", title: "sans titre", price: 350 },
      { image: "2022_sans-titre_9.jpg", title: "sans titre", price: 350 },
      { image: "2022_sans-titre_10.jpg", title: "sans titre", price: 350 },
      { image: "2022_sans-titre_11.jpg", title: "sans titre", price: 400 },
      { image: "2022_sans-titre_12.jpg", title: "sans titre", price: 400 },
      { image: "2022_sans-titre_13.jpg", title: "sans titre", price: 400 },
      { image: "2022_sans-titre_14.jpg", title: "sans titre", price: 450 },
      { image: "2022_sans-titre_15.jpg", title: "sans titre", price: 500 },
      { image: "2022_sans-titre_16.jpg", title: "sans titre", price: 500 },
      { image: "2022_sans-titre_17.jpg", title: "sans titre", price: 600 },
      { image: "2022_sans-titre_18.jpg", title: "sans titre", price: 600 },
      { image: "2022_sans-titre_19.jpg", title: "sans titre", price: 800 },
    ],
  },
  {
    label: "2020/21",
    folder: "2020-2021",
    open: false,
    works: [
      { image: "2021_sans-titre_1.jpg", title: "sans titre", price: 150, year: 2021 },
      { image: "2021_sans-titre_2.jpg", title: "sans titre", price: 150, year: 2021 },
      { image: "2021_sans-titre_3.jpg", title: "sans titre", price: 150, year: 2021 },
      { image: "2021_sans-titre_4.jpg", title: "sans titre", price: 150, year: 2021 },
      { image: "2021_sans-titre_5.jpg", title: "sans titre", price: 150, year: 2021 },
      { image: "2021_sans-titre_6.jpg", title: "sans titre", price: 150, year: 2021 },
      { image: "2021_sans-titre_7.jpg", title: "sans titre", price: 200, year: 2021 },
      { image: "2021_sans-titre_8.jpg", title: "sans titre", price: 200, year: 2021 },
      { image: "2021_sans-titre_9.jpg", title: "sans titre", price: 200, year: 2021 },
      { image: "2021_sans-titre_10.jpg", title: "sans titre", price: 200, year: 2021 },
      { image: "2021_sans-titre_11.jpg", title: "sans titre", price: 200, year: 2021 },
      { image: "2021_sans-titre_12.jpg", title: "sans titre", price: 200, year: 2021 },
      { image: "2020_sans-titre_1.jpg", title: "sans titre", price: 200, year: 2020 },
      { image: "2020_sans-titre_2.jpg", title: "sans titre", price: 250, year: 2020 },
      { image: "2020_sans-titre_3.jpg", title: "sans titre", price: 250, year: 2020 },
      { image: "2020_sans-titre_4.jpg", title: "sans titre", price: 250, year: 2020 },
      { image: "2020_sans-titre_5.jpg", title: "sans titre", price: 250, year: 2020 },
      { image: "2020_sans-titre_6.jpg", title: "sans titre", price: 250, year: 2020 },
      { image: "2020_sans-titre_7.jpg", title: "sans titre", price: 300, year: 2020 },
      { image: "2020_sans-titre_8.jpg", title: "sans titre", price: 350, year: 2020 },
      { image: "2020_sans-titre_9.jpg", title: "sans titre", price: 350, year: 2020 },
      { image: "2020_sans-titre_10.jpg", title: "sans titre", price: 400, year: 2020 },
      { image: "2020_sans-titre_11.jpg", title: "sans titre", price: 400, year: 2020 },
      { image: "2020_sans-titre_12.jpg", title: "sans titre", price: 450, year: 2020 },
    ],
  },
];
