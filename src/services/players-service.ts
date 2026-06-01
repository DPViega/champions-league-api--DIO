import *as PlayersRepository from "../repositories/players-repository";
import * as HttpResponse from "../utils/http-helper";
import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-models";


export const getPlayerService = async () =>{

    const data = await PlayersRepository.findAllPlayers();

    let response = null;

    if (data) {
        response = await HttpResponse.ok(data);
    }else{
        response = await HttpResponse.noContent();
    }

    return response;
};

export const getPlayerByIdService = async (id: number) => {
    //pedir pro repositório de dados
    const data = await PlayersRepository.findPlayerById(id);

    let response = null;

    if (data) {
        response = await HttpResponse.ok(data);
    }else{
        response = await HttpResponse.noContent();
    }

    return response;

};

export const postPlayerService = async (player: PlayerModel) => {

    let response = null;

    if(Object.keys(player).length !== 0){

        await PlayersRepository.insertPlayer(player);
        response = await HttpResponse.created(player);

    }else{

        response = await HttpResponse.badRequest('Bad Request!');

    }

    return response;
};

export const deletePlayerService = async (id: number) => {

    let response = null;
    const isDeleted = await PlayersRepository.deleteOnePlayer(id);

    if(isDeleted){

        response = await HttpResponse.ok({ message: "Player deleted successfully" });

    }else{

        response = await HttpResponse.notFound("Player not found!");

    }

    return response;

};

export const updatePlayerService = async (id: number, statistics: StatisticsModel) => {
    
    let response = null;
    const data = await PlayersRepository.findAndModifyPlayer(id, statistics);

    if(Object.keys(data).length !== 0){
        response = await HttpResponse.badRequest("Player not found!"); 
    }else{
        response = await HttpResponse.ok(data);
    }
    
    return response;
}
