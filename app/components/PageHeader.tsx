export default function PageHeader({ title, page }: { title: string, page: string }) {
    return (
        <div className="page-header mb-0">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <h2>{title}</h2>
                    </div>
                    <div className="col-12">
                        <a href="">Home</a>
                        <a href="">{page}</a>
                    </div>
                </div>
            </div>
        </div>
    );
}