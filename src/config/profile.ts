export const siteBase = import.meta.env.BASE_URL

export const profile = {
  name: { en: 'Kunakorn Khamcharoen', th: 'คุณากร ขำเจริญ' },
  nickname: 'Au',
  github: 'https://github.com/ZphinxGZ',
  githubHandle: 'ZphinxGZ',
  portrait: siteBase + 'images/profile.jpg',
  email: 'zeeyou.ou@gmail.com',
  phone: { display: '082-110-2065', international: '+66821102065' },
  resume: siteBase + 'resume/kunakorn-khamcharoen.pdf',
  availability: { en: '4 January – 23 April 2027', th: '4 มกราคม – 23 เมษายน 2570' },
  start: '2027-01-04',
  end: '2027-04-23',
}

export const contactLinks = {
  email: 'mailto:' + profile.email,
  phone: 'tel:' + profile.phone.international,
}
