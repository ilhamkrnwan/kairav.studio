// Kairav Studio members: GitHub public data only (kairavstudio.md K4, K10), display names per K23; web = the profile's own web field.
// role/bio: from the GitHub bio or the member's own site (rahmativaldy, HudaMuliya, fantzyyy = Irfan Al Barqi: given by the team,
// read 21 Dec 2026), in plain words. They are i18n keys: English here, Indonesian in i18n/lang/id/teams.json.
// WhatsApp numbers and campus affiliation are left out on purpose (K21, §2). A member without a role shows as "Developer" (K29).
export type Social = { type: 'email' | 'instagram' | 'linkedin' | 'x', url: string }
export type Member = { handle: string, id: number, name: string, role: string | null, bio: string | null, loc: string | null, web: string | null, social: Social[] }

export const members: Member[] = [
  {
    "handle": "adianvel",
    "id": 146847315,
    "name": "M. Ilham Adiansyah",
    "role": "Freelance Developer",
    "bio": "Curious about how everything works, and currently freelancing.",
    "loc": "Yogyakarta",
    "web": "https://adianvel.me",
    "social": [
      {
        "type": "x",
        "url": "https://x.com/adiantsx"
      },
      {
        "type": "linkedin",
        "url": "https://www.linkedin.com/in/adiansyah/"
      }
    ]
  },
  {
    "handle": "fantzyyy",
    "id": 187471623,
    "name": "Miftahul Irfan Al Barqi",
    "role": "Project Manager",
    "bio": "Bridges digital product strategy and the technical work, so the plan and the result stay aligned.",
    "loc": "Yogyakarta",
    "web": "https://irfanalbarqi.vercel.app",
    "social": [
      {
        "type": "linkedin",
        "url": "https://linkedin.com/in/irfanalbarqi"
      }
    ]
  },
  {
    "handle": "HudaMuliya",
    "id": 194223181,
    "name": "Huda Muliya",
    "role": "Frontend Developer & UI/UX",
    "bio": "Focused on building clean, functional websites, from the interface design to the pages people use.",
    "loc": "Yogyakarta",
    "web": "https://hudamuliya.my.id",
    "social": [
      {
        "type": "email",
        "url": "mailto:hudamuliya@gmail.com"
      },
      {
        "type": "instagram",
        "url": "https://www.instagram.com/huda0xa___"
      },
      {
        "type": "linkedin",
        "url": "https://www.linkedin.com/in/hudamuliya/"
      }
    ]
  },
  {
    "handle": "ilhamkrnwan",
    "id": 108761467,
    "name": "Ilham Kurniawan",
    "role": "Fullstack Web & Mobile Developer",
    "bio": "Builds modern web and mobile apps that are ready to grow, while going deeper into AI.",
    "loc": "Blora – Yogyakarta",
    "web": "https://ilhamkrnwan.my.id",
    "social": [
      {
        "type": "instagram",
        "url": "https://www.instagram.com/ilhamkrnwan__/"
      },
      {
        "type": "linkedin",
        "url": "https://www.linkedin.com/in/ilham-kurniawan-9667891b7/"
      }
    ]
  },
  {
    "handle": "ilhamust",
    "id": 106384179,
    "name": "Ilham Mustaqim",
    "role": null,
    "bio": null,
    "loc": "Yogyakarta",
    "web": "https://ilhammustaqim.my.id",
    "social": [
      {
        "type": "instagram",
        "url": "https://www.instagram.com/_ilhammustaqim"
      },
      {
        "type": "linkedin",
        "url": "https://www.linkedin.com/in/ilham-must"
      }
    ]
  },
  {
    "handle": "JurisDataNerd",
    "id": 158026102,
    "name": "Fauzan Arisanto",
    "role": "Web & Fullstack Developer",
    "bio": "Builds websites from the interface to the system behind it, and takes freelance projects.",
    "loc": "Indonesia",
    "web": "https://fauzanarisanto.my.id",
    "social": [
      {
        "type": "linkedin",
        "url": "https://www.linkedin.com/in/fauzanarisanto/"
      },
      {
        "type": "instagram",
        "url": "https://www.instagram.com/fauzanarisanto/"
      }
    ]
  },
  {
    // name, role, bio and location from mofttach.my.id, given by the team (22 Dec 2026)
    "handle": "Mofttach",
    "id": 74574678,
    "name": "Mohammad Fattachul 'Alim",
    "role": "AI, Blockchain & IoT Developer",
    "bio": "Builds with AI, blockchain, and IoT, and brings people together in tech communities.",
    "loc": "Yogyakarta",
    "web": "https://mofttach.my.id",
    "social": [
      {
        "type": "email",
        "url": "mailto:mofttach@gmail.com"
      },
      {
        "type": "instagram",
        "url": "https://instagram.com/mofttach"
      },
      {
        "type": "linkedin",
        "url": "https://linkedin.com/in/mofttach"
      },
      {
        "type": "x",
        "url": "https://x.com/mofttach"
      }
    ]
  },
  {
    "handle": "rahmativaldy",
    "id": 187558732,
    "name": "Rahmat Ivaldy",
    "role": "Frontend, Mobile Developer & UI/UX Designer",
    "bio": "Designs the interface and builds the product too, for websites and phone apps.",
    "loc": "Indonesia",
    "web": "https://rahmativaldy.vercel.app",
    "social": []
  },
  {
    // role, bio, web and social links confirmed by Reyyy-05 (29 Dec 2026) and reyhanalbar.vercel.app
    "handle": "Reyyy-05",
    "id": 195167960,
    "name": "Reyhan Albar Fahryan",
    "role": "Fullstack, IoT & Mobile Developer",
    "bio": "Works directly with people in the field to uncover real problems, then recommends and builds practical digital solutions across web, mobile, and connected IoT devices.",
    "loc": "Yogyakarta",
    "web": "https://reyhanalbar.vercel.app",
    "social": [
      {
        "type": "email",
        "url": "mailto:rayhanalbar75@gmail.com"
      },
      {
        "type": "instagram",
        "url": "https://www.instagram.com/reyhanalbar_05/"
      },
      {
        "type": "linkedin",
        "url": "https://www.linkedin.com/in/reyhan-albar-fahryan"
      }
    ]
  },
  {
    // name, role, bio and location from sanmhmd.vercel.app, given by the team (22 Dec 2026)
    "handle": "san1700",
    "id": 218197746,
    "name": "Mohammad Ikhsan",
    "role": "Video Editor & Visual Creator",
    "bio": "Tells stories through video, drone footage, photography, and graphic design.",
    "loc": "Yogyakarta",
    "web": "https://sanmhmd.vercel.app",
    "social": [
      {
        "type": "email",
        "url": "mailto:iechantwiranata@gmail.com"
      },
      {
        "type": "instagram",
        "url": "https://www.instagram.com/san_mhmd17/"
      },
      {
        "type": "linkedin",
        "url": "https://www.linkedin.com/in/mohammad-ikhsan-2474a240b"
      }
    ]
  },
  {
    // role, bio, web and social links from ulilzam.dev, given by the team (24 Dec 2026)
    "handle": "ulililzam",
    "id": 145528079,
    "name": "Ah Irfan Ulil Ilzam",
    "role": "Mobile Engineer",
    "bio": "Ships production mobile apps built to run reliably offline, alongside supporting web platforms for everyday field operations.",
    "loc": "Yogyakarta",
    "web": "https://ulilzam.dev",
    "social": [
      {
        "type": "email",
        "url": "mailto:ulilirvan@gmail.com"
      },
      {
        "type": "instagram",
        "url": "https://instagram.com/ulil.ilzam"
      }
    ]
  },
  {
    "handle": "zer005",
    "id": 183762217,
    "name": "Ahmad Nor Hidayah Aditya Pavilion",
    "role": "Fullstack Developer & IoT",
    "bio": "Builds apps from the interface to the system behind it, and IoT devices too.",
    "loc": null,
    "web": null,
    "social": [
      {
        "type": "linkedin",
        "url": "https://www.linkedin.com/in/ahmad-nor-hidayah-aditya-pavilion"
      }
    ]
  }
]

export const avatar = (m: Member, size = 160) => `https://avatars.githubusercontent.com/u/${m.id}?v=4&s=${size}`
export const findMember = (handle: string) => members.find(m => m.handle.toLowerCase() === handle.toLowerCase())
