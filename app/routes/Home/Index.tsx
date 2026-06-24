import { PageLayout } from "~/Components/PageLayout";
import VideoModal from "~/Components/VideoModal";
import Carousel from "./components/Carousel";
import FoodList from "../Product/Components/FoodList";
import CategoryOption from "../Product/Components/CategoryOption";
import BookingContent from "../Booking/Components/BookingContent";
import AboutContent from "../About/Components/AboutContent";
import FeatureContent from "../Feature/Components/FeatureContent";
import TeamContent from "../Team/Components/TeamContent";
import ContactContent from "../Contact/Components/ContactContent";
import BlogContent from "../Blog/Components/BlogContent";
import Testimonial from "./components/Testimonial";

export default function Home() {
    return (
        <PageLayout>

            <Carousel />

            <BookingContent />

            <AboutContent />

            <VideoModal />

            <FeatureContent />

            <CategoryOption />

            <FoodList />

            <TeamContent />

            <Testimonial />

            <ContactContent />

            <BlogContent />



        </PageLayout>
    );
}
