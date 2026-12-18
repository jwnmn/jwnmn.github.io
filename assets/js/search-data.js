// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "news-presented-at-hri-2026-in-edinburgh-scotland",
          title: 'Presented at HRI 2026 in Edinburgh, Scotland!',
          description: "",
          section: "News",},{id: "news-accepted-to-ro-man-2026-lbr",
          title: 'Accepted to RO-MAN 2026 LBR!',
          description: "",
          section: "News",},{id: "news-accepted-to-chi-2027-full-paper-see-you-in-pittsburgh",
          title: 'Accepted to CHI 2027 full paper! See you in Pittsburgh!',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%69%77%6F%6E%6D%6F%6F%6E@%75%63%68%69%63%61%67%6F.%65%64%75", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=hOs4MU8AAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jiwon-moon", "_blank");
        },
      },];
