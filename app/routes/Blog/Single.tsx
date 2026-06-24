import PageHeader from "~/Components/PageHeader";
import { PageLayout } from "~/Components/PageLayout";
import DetailContent from "./Components/DetailContent";

export default function BlogDetails() {
    return (
        <PageLayout>

            <PageHeader title="Blog Details" page="BlogDetails" />

            <DetailContent />

        </PageLayout>
    );
}
