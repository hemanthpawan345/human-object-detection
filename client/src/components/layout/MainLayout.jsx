import Header from "./Header";
import Footer from "./Footer";

const MainLayout = ({
  children,
  center = false,
  showProfile = true,
  showFooter = true,
}) => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header showProfile={showProfile} />
      <main
        className={`flex-grow-1 d-flex ${
          center ? "align-items-center justify-content-center" : ""
        }`}
      >
        <div className="w-100">{children}</div>
      </main>
      {showFooter && <Footer />}
    </div>
  );
};

export default MainLayout;
