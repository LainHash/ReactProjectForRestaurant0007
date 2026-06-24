import PageHeader from "~/Components/PageHeader";
import { PageLayout } from "~/Components/PageLayout";
import Menu from "../Product/Menu";
import FoodList from "../Product/Components/FoodList";
import BookingContent from "./Components/BookingContent";

export default function booking() {
    return (
        <PageLayout>

            <PageHeader title="Book A Table" page="Booking" />

            <BookingContent />

            <FoodList />

        </PageLayout>
    );
}
