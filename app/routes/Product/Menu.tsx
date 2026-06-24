import { PageLayout } from "~/Components/PageLayout";
import FoodList from "./Components/FoodList";
import PageHeader from "~/Components/PageHeader";
import CategoryOption from "./Components/CategoryOption";

export default function Menu() {
    return (
        <PageLayout>

            <PageHeader title="Menu" page="Menu" />

            <CategoryOption />

            <FoodList />



        </PageLayout>
    );
}
