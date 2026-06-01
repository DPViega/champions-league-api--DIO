import { Request, Response } from "express";
import * as PlayersService  from "../services/players-service";
import { StatisticsModel } from "../models/statistics-models";

export const getPlayers = async (req: Request, res: Response) => {
    const httpResponse = await PlayersService.getPlayerService();

    return res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getPlayerById = async (req: Request, res: Response) => {

    const id = Number(req.params.id as string);

    const httpResponse = await PlayersService.getPlayerByIdService(id);

    return res.status(httpResponse.statusCode).json(httpResponse.body);
};


export const postPlayer = async (req: Request, res: Response) => {
    
    const bodyValue = req.body;
    
    const httpResponse = await PlayersService.postPlayerService(bodyValue);

    if (httpResponse){

        res.status(httpResponse.statusCode).json(httpResponse.body);

    }
}

export const deletePlayer = async (req: Request, res: Response) => {

    const id = Number(req.params.id);

    const httpResponse = await PlayersService.deletePlayerService(id);

    return res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const updatePlayer = async (req: Request, res: Response) => {

    const id = Number(req.params.id);
    const bodyValue: StatisticsModel = req.body;
    
    const httpResponse = await PlayersService.updatePlayerService(id, bodyValue);

    return res.status(httpResponse.statusCode).json(httpResponse.body);
}
