import logoOriginal from './assets/logo.png'
import logoPonto from './assets/ponto-da-chave.svg'

export const pontoDaChave = import.meta.env.MODE === 'ponto'
export const logoSrc = pontoDaChave ? logoPonto : logoOriginal
export const nomeLoja = pontoDaChave ? 'Ponto da Chave J&C' : 'J&C Variedades'
