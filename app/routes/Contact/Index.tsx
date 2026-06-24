import PageHeader from "~/Components/PageHeader";
import { PageLayout } from "~/Components/PageLayout";
import ContactContent from "./Components/ContactContent";

export default function Contact() {
    return (
        <PageLayout>

            <PageHeader title="Contact Us" page="Contact" />

            <ContactContent />

        </PageLayout>
    );
}
