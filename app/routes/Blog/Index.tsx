import PageHeader from "~/Components/PageHeader";
import { PageLayout } from "~/Components/PageLayout";
import BlogContent from "./Components/BlogContent";

export default function Blog() {
    return (
        <PageLayout>

            <PageHeader title="Blog" page="Blog" />

            <BlogContent />

        </PageLayout>
    );
}
