import axios from "axios";
// import fetch from "node-fetch";
import Global from "./../Global";

export default class SeriesServices {

    getSeries() {
        return new Promise((resolve) => {
            let request = "api/Series"
            axios.get(Global.urlApi + request).then(response => {
                resolve(response.data)
            })
        })
    }

    getSerieData(id) {
        return new Promise((resolve) => {
            let request = "api/Series/" + id
            axios.get(Global.urlApi + request).then(response => {
                resolve(response.data)
            })
        })
    }

    getCharacters(id) {
        return new Promise((resolve) => {
            let request = "api/Series/PersonajesSerie/" + id
            axios.get(Global.urlApi + request).then(response => {
                resolve(response.data)
            })
        })
    }

    insertNewCharacter(newObject) {
        return new Promise((resolve) => {
            let request = "api/Personajes"
            axios.post(Global.urlApi + request, newObject).then(response => {
                resolve(response)
            })
        })
    }

    getAllCharacters() {
        return new Promise((resolve) => {
            let request = "api/Personajes"
            axios.get(Global.urlApi + request).then(response => {
                resolve(response.data)
            })
        })
    }

    modifyCharacter(idpe,idse) {
        return new Promise((resolve) => {
            let request = "api/Personajes/" + idpe + "/" + idse
            axios.put(Global.urlApi + request).then(response => {
                resolve(response)
            })
        })
    }
}