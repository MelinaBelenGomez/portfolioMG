import "./Footer.scss";

function Footer() {
    return (
        <footer className="footer">

            <p>© {new Date().getFullYear()}  Gomez Melina.</p>

            <p>Desarrollado con React, SCSS y ♡.</p>

        </footer>
    )
}

export default Footer