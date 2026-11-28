// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-group",
          title: "Group",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Course Materials",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-contact",
          title: "Contact",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contact/";
          },
        },{id: "news-joined-iit-bombay-as-an-assistant-professor-in-the-department-of-mechanical-engineering-to-new-beginnings",
          title: 'Joined IIT Bombay as an assistant professor in the department of Mechanical Engineering....',
          description: "",
          section: "News",},{id: "news-invited-talk-inertial-migration-of-spheroids-in-channel-flow-at-the-3rd-msyim-2026-held-at-iit-kanpur",
          title: 'Invited talk Inertial migration of spheroids in channel flow at the 3rd MSYIM,...',
          description: "",
          section: "News",},{id: "news-received-the-anrf-early-career-research-grant-ecrg",
          title: 'Received the ANRF Early Career Research Grant (ECRG)!',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_3.html";
            },},{id: "news-dr-susmita-samanta-has-joined-the-group-as-an-institute-postdoctoral-fellow",
          title: 'Dr. Susmita Samanta has joined the group as an Institute Postdoctoral Fellow',
          description: "",
          section: "News",},{id: "news-paper-published-in-jfm",
          title: 'Paper published in JFM!',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_5.html";
            },},{id: "news-dr-akanksha-thakur-joins-as-an-institute-postdoctoral-fellow-ipdf-welcome-to-the-group",
          title: 'Dr. Akanksha Thakur joins as an Institute Postdoctoral Fellow (IPDF). Welcome to the...',
          description: "",
          section: "News",},{id: "news-completion-of-me-662-autumn-2026",
          title: 'Completion of ME 662 – Autumn 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_me662_2026.html";
            },},{id: "projects-particle-migration-in-channel-flows",
          title: 'Particle migration in channel flows',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project.html";
            },},{id: "projects-particle-laden-turbulent-flows",
          title: 'Particle-laden turbulent flows',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project.html";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
