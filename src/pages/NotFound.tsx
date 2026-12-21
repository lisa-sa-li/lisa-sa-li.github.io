import Layout from "../components/Layout";

export default function NotFound() {
    return (
        <Layout footer={false}>
            <div className="error-background">
                <div className="name-text error-text">
                    <div className="Lisa-div error-div">
                        <h1 id="Lisa">404</h1>
                        <p id="Lisa1">404</p>
                    </div>
                    <p className="error-msg sans-serif-font">Sorry idk what happened</p>
                    <a href="/">
                        <button className="yellow-button error-button">
                            Return Home
                        </button>
                    </a>
                </div>
            </div>
        </Layout>
    );
}
