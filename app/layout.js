import "./globals.css";
export const metadata = {
  title: "Tejas Fort Tech | AI & Robotics for Schools, Software for Businesses",
  description: "Tejas Fort Tech, Nalanda (Bihar): AI & Robotics trainers and labs for schools, school ERP, websites, mobile apps, digital marketing and industry training for BCA, B.Tech and Polytechnic students.",
};
export default function RootLayout({ children }) {
  return (<html lang="en"><body>{children}</body></html>);
}
