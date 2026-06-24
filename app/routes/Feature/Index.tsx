import PageHeader from "~/Components/PageHeader";
import { PageLayout } from "~/Components/PageLayout";
import FeatureContent from "./Components/FeatureContent";

export default function Feature() {
    return (
        <PageLayout>
            <PageHeader title="Feature" page="Feature" />

            <FeatureContent />

        </PageLayout>
    );
}
