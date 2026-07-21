class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <footer class="rodape">

            <div class="coluna">
                <h4>Receita da Vez ®</h4>
                <p>Cozinhar é transformar ingredientes em momentos especiais.</p>
            </div>

            <div class="coluna">
                <h4>Navegação</h4>
                <a href="../index.html">Início</a>
                <a href="#">Receitas</a>
                <a href="cadastro.html">Cadastro</a>
                <a href="login.html">Login</a>
            </div>

            <div class="coluna">
                <h4>Institucional</h4>
                <a href="#">Quem Somos</a>
                <a href="#">Contato</a>
                <a href="#">Termos de Uso</a>
                <a href="#">Política de Privacidade</a>
            </div>

        </footer>

        <div class="copyright">
            © 2026 Receita da Vez • Desenvolvido por Hingrid Fernandes
        </div>
        `;
    }
}

customElements.define('site-footer', SiteFooter);