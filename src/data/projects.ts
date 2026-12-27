import type { StaticImageData } from "next/image";
import { calculator, commerce, dashboard, movie, weather } from "@/assets";

export interface Project {
  title: string;
  image: StaticImageData;
  desc: string;
  desc2?: string;
  stack: string;
  code: string;
  link: string;
  /** Featured projects also appear on the home page */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Movie App",
    featured: true,
    image: movie,
    desc: `The Movies App is a dynamic web application built with ReactJS that allows users to search for movies, TV series, and actors. It features a multi-criteria search function, enabling users to find content based on various filters and sorting options. The app includes a user-friendly interface with light and dark mode theming using MUI.`,
    desc2: `Users can also save their favorite movies, actors, and TV series for easy access. The frontend is deployed on AWS S3 and CloudFront, ensuring a fast and reliable user experience. The app integrates with various TMDB API endpoints to provide up-to-date and detailed movie information.`,
    stack:
      "Typescript, Reactjs, Storybook, MUI, TMDB-API, AWS-CDK, React-Query, React-Hook-Form, Vitejs",
    code: "https://github.com/mezebu/moviesApp",
    link: "https://developement--euphonious-malabi-55c3be.netlify.app/",
  },
  {
    title: "Weather App",
    image: weather,
    desc: `A simple weather app that  uses OpenWeatherMap, a third-party API that allows a user get
           up-to-date weather information for any location on the planet, including over 200,000
           cities.`,
    desc2: `Some other features include; fetching the user’s geolocation, the ability to view weather
           data in either Celsius or Fahrenheit and the current time of any location inputted by the
           user.`,
    stack: "OpenWeatherMap API, MUI, Nextjs, Axios, Moment, Momemt-Timezone",
    code: "https://github.com/mezebu/weather",
    link: "https://fanciful-marshmallow-d4a254.netlify.app/",
  },
  {
    title: "CommerceJS",
    image: commerce,
    desc: `An e-commerce app that uses Commerce JS headless SDK. It provides users with a
           smooth shopping experience that isn’t limited to a single product checkout flow but can
           add multiple items to a shopping cart and allow the user to manage that cart.`,
    desc2: `The shopping cart can include how many products someone wants to purchase, which
            products they wish to purchase, the total cost, and the shipping cost depending on the
            address provided. Users can also filter the products based and categories and prices.
            These features, together with the product information, all contribute to a very dynamic
            experience that will guide the user through the checkout process.`,
    stack: "Reactjs, @chec/commerceJs, MUI, React-Hook-Form, React Router",
    code: "https://github.com/mezebu/commerce-js",
    link: "https://cosmic-licorice-418a80.netlify.app/",
  },
  {
    title: "Calculator",
    image: calculator,
    desc: `I created this Calculator using JavaScript, as well as HTML and CSS web programming. 
           This Calculator does fundamental operations such as addition, multiplication, subtraction, 
           and division, as well as computes a variety of percentage values, such as the % difference 
           between two supplied numbers.`,
    code: "https://github.com/mezebu/calculator",
    link: "https://mezebu.github.io/calculator/",
    stack: "HTML, CSS, Javascript",
  },
  {
    title: "Dashboard",
    featured: true,
    image: dashboard,
    desc: `A simple Dashboard interface designed to provide users with a 
           comprehensive and intuitive way to visualize and analyze data. Built on top of the
           Material-UI library, the dashboard features a sleek and modern design with customizable
           components that can be tailored to suit your specific needs.`,
    desc2: `The dashboard offers a range of data visualization tools, including charts, graphs, and 
            tables, that allow you to explore and analyze your data in a variety of ways. You can filter
            and sort data, create custom views, and drill down into specific data points to gain deeper
            insights into your data.`,
    stack: `Reactjs, ChartJS, MUI, Firebase, Axios, React Router, Framer Motion`,
    code: "https://github.com/mezebu/admin-dashboard",
    link: "https://transcendent-vacherin-3e33c3.netlify.app/",
  },
];
