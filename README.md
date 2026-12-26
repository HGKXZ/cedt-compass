<div align="center">

<img src="public/logo.svg" alt="CEDT Compass logo" width="120">

# CEDT Compass

**Find your way to every CEDT portal.**<br>
ทางลัดไปยังทุกเว็บไซต์ของสาขา CEDT

[**cedt-compass.vercel.app**](https://cedt-compass.vercel.app)

</div>

CEDT Compass is a one-page directory of the websites that CEDT students at the Faculty of Engineering, Chulalongkorn University use.

## Sites

| Category | Site | What it is for |
| --- | --- | --- |
| Academic | [CEDT Elective](https://elective.cedt.community/) | Register for department elective courses |
| Academic | [CEDT Capstone](https://capstone.cedt.community/) | Track and submit your Capstone project |
| Academic | [NISITEZ](https://nisitez.siamcodex.com/) | View your grades, Talent Journey history and competency levels |
| Career | [CEDT Intern Portal](https://cedtintern.cp.eng.chula.ac.th/) | Apply for internships |
| Career | [CEDT ICES](https://cedt-ices.com/) | Submit internship evaluations |
| Student life | [CEDT Talent Journey](https://talent.cedt.community/) | Earn activity points and register for Friday Activity |

## Features

- Thai and English, with light and dark themes. Your choices are remembered in cookies.
- Snow from 25 December to 1 January, Bangkok time. It stays off if your device is set to reduce motion.
- No third-party scripts, enforced by a strict Content Security Policy.

## Development

Built with Next.js 16 (App Router), React 19 and Tailwind CSS v4, in plain JavaScript. You need Node.js 20.9 or later.

```bash
git clone https://github.com/HGKXZ/cedt-compass.git
cd cedt-compass
npm install
npm run dev
```

Then open <http://localhost:3000>. To see the snow on any date, open <http://localhost:3000/?snow>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Create a production build (needs network access to fetch the font) |
| `npm run start` | Serve the production build |

## Add a site

Add an entry to `links` in [`src/components/data.js`](src/components/data.js), with both English and Thai text:

```js
{
  category: "Academic", // or "Career", "StudentLife"
  url: "https://example.com/",
  name: { en: "Site name", th: "ชื่อเว็บไซต์" },
  desc: { en: "What it is for.", th: "คำอธิบายสั้น ๆ" },
},
```

For a new category, add it to `categoryStyle` in the same file **and** to `CATEGORY_ORDER` in [`src/components/CompassPage.jsx`](src/components/CompassPage.jsx). Otherwise its links will not appear.

Before you open a pull request, run `npm run lint` and `npm run build`.
