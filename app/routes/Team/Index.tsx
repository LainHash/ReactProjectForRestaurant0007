import PageHeader from "~/Components/PageHeader";
import { PageLayout } from "~/Components/PageLayout";
import TeamContent from "./Components/TeamContent";

export default function Page() {
    return (
        <PageLayout>

            <PageHeader title="Master Chef" page="Team" />


            <TeamContent />



        </PageLayout>
    );
}
