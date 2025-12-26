import MainLayout from "../components/layout/MainLayout";

const About = () => (
  <>
    <MainLayout showFooter={false}>
      <div className="container mt-5">
        <h3>About This Project</h3>
        <p>
          This web application uses YOLO-based object detection to detect humans
          in images, videos, and live streams.
        </p>
      </div>
    </MainLayout>
  </>
);

export default About;
