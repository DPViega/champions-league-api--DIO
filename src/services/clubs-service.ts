import * as HttpResponse from "../utils/http-helper";
import * as ClubRepository from "../repositories/clubs-repository";

export const getClubService = async () => {

    const data = await ClubRepository.findAllClubs();

    if (data.length === 0) {
        return HttpResponse.notFound("Nenhum clube encontrado");
    }

    const response = HttpResponse.ok(data);

    return response;

}