class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
    <header class="cabecalho">
        <a class="logo" href="../pages/index.html">
            <img src="../assets/images/logo.png" alt="Logo Marmita da Vez">
        </a>

        <nav class="navegacao">
            <a href="#">Fitness</a>
            <a href="#">Low Carb</a>
            <a href="#">Vegetariana</a>
            <a href="#">Proteica</a>
        </nav>

        <div class="acoes">
                <a href="../pages/login.html" class="btn">Entrar</a>
            </div>
    </header>
`;
    }
}

customElements.define('site-header', SiteHeader);
