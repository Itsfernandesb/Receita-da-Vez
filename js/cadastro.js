import { buscarCep } from "./services/viacep.js";

const campoCep = document.getElementById("cep");

const campoRua = document.getElementById("logradouro");
const campoBairro = document.getElementById("bairro");
const campoCidade = document.getElementById("cidade");
const campoUf = document.getElementById("uf");

const aviso = document.getElementById("aviso");

if (campoCep) {
    campoCep.addEventListener("blur", async () => { 

    aviso.textContent = "";

    try {

        const endereco = await buscarCep(campoCep.value);

        campoRua.value = endereco.logradouro;
        campoBairro.value = endereco.bairro;
        campoCidade.value = endereco.localidade;
        campoUf.value = endereco.uf;

    } catch (erro) {

        aviso.textContent = erro.message;

        campoRua.value = "";
        campoBairro.value = "";
        campoCidade.value = "";
        campoUf.value = "";

    }

});
}