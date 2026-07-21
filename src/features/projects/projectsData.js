import schoolImage from "../../assets/images/projects/school-management.jpg";
import movieImage from "../../assets/images/projects/movie-explorer.jpg";
import ecommerceImage from "../../assets/images/projects/ecommerce.jpg";
import todoImage from "../../assets/images/projects/task-management.jpg";
import weatherImage from "../../assets/images/projects/weather.jpg";
import spotifyImage from "../../assets/images/projects/spotify-clone.jpg";

const projectsData = [
  
  {
    id: 1,
    title: "School Management System",
    categories: [
      "Full Stack",
      "React",
      "Spring Boot"
    ],
    image: schoolImage,
    description:
      "Student Management System using Spring Boot and React.",
    technologies: [
      "React",
      "Redux Toolkit",
      "Spring Boot",
      "MySQL"
    ],
    features: [
      "Student Management",
      "Subject Management",
      "Exam Management",
      "Marks Management",
      "REST API Integration",
      "Responsive Dashboard"
    ],
    github: "https://github.com/JayasaiKarthik-G/School-Management-System.git",
    live: "https://school-management-system-nine-eosin.vercel.app/"
  },
  {
    id: 2,
    title: "Movie Emplorer Application",
    categories: [
      "React"
    ],
    image: movieImage,
    description:
      "Responsive movie browsing application with Redux state management.",
    technologies: [
      "React",
      "Redux Toolkit",
      "React Router",
      "Material UI"
    ],
    features: [
      "Movie Search",
      "Genre Filtering",
      "Favorites Management",
      "Movie Details",
      "Trailer Integration",
      "Responsive UI"
    ],
    github: "https://github.com/JayasaiKarthik-G/Movie-Explorer-App.git",
    live: "https://movie-explorer-app-three-iota.vercel.app/"
  },
  {
    id: 3,
    title: "E-Commerce Application",
    categories: [
      "React"
    ],
    image: ecommerceImage,
    description:
      "Responsive e-commerce application with Redux Toolkit.",
    technologies: [
      "React",
      "Redux Toolkit",
      "React Router",
      "Material UI",
      "JWT"
    ],
    features: [
      "Product Listing",
      "Shopping Cart",
      "Product Search",
      "Responsive UI",
      "Redux State Management",
      "API Integration"
    ],
    github: "https://github.com/JayasaiKarthik-G/React-Redux-E-Commerce-App.git",
    live: "https://react-redux-e-commerce-app-five.vercel.app/"
  },
  {
    id: 4,
    title: "Task Manager Application",
    categories: [
      "Full Stack",
      "JavaScript",
      "Bootstrap"
    ],
    image: todoImage,
    description:
      "Task Management Application with authentication.",
    technologies: [
      "JavaScript",
      "Bootstrap",
      "JWT"
    ],
    features: [
      "User Authentication",
      "Task CRUD",
      "Task Sorting",
      "JWT Security",
      "Responsive Design",
      "REST API Integration"
    ],
    github: "https://github.com/JayasaiKarthik-G/Personal-Task-Manager-App.git",
    live: "https://personal-task-manager-app-seven.vercel.app"
  },
  {
    id: 5,
    title: "Weather Forecast Application",
    categories: [
      "JavaScript",
      "Bootstrap"
    ],
    image: weatherImage,
    description:
      "Responsive weather application with real-time forecast data.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
      "Weather API"
    ],
    features: [
      "City Search",
      "Current Weather",
      "3-Day Forecast",
      "Air Conditions",
      "Responsive Design",
      "API Integration"
    ],
    github: "https://github.com/JayasaiKarthik-G/Weather-Condition-Application.git",
    live: "https://weather-condition-application-six.vercel.app/"
  },
  {
    id: 6,
    title: "Spotify Clone Project",
    categories: [
      "HTML & CSS"
    ],
    image: spotifyImage,
    description:
      "Responsive Spotify-inspired music streaming interface.",
    technologies: [
      "HTML5",
      "CSS3",
      "Flexbox",
      "CSS Grid",
      "Media Queries"
    ],
    features: [
      "Responsive Layout",
      "Sidebar Navigation",
      "Music Cards",
      "Media Player",
      "CSS Grid",
      "Modern UI"
    ],
    github: "https://github.com/JayasaiKarthik-G/Spotify-Clone-Project.git",
    live: "https://spotify-clone-project-tan.vercel.app/"
  },
  
];

export default projectsData;