import PageHeader from "~/Components/PageHeader";
import { PageLayout } from "~/Components/PageLayout";
import VideoModal from "~/Components/VideoModal";
import CategoryOption from "../Product/Components/CategoryOption";
import AboutContent from "./Components/AboutContent";


export default function Page() {
    return (
        <PageLayout>
            <PageHeader title="About Us" page="About" />

            <CategoryOption />


            <AboutContent />

            <VideoModal />




        </PageLayout>
    );
}
