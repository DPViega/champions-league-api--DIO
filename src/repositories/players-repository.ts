import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-models";

const database: PlayerModel[] =
  [
    {
      "id": 1,
      "name": "Vinicius Júnior",
      "club": "Real Madrid",
      "nationality": "Brazil",
      "position": "Left Winger",
      "statistics": {
        "Overall": 89,
        "Pace": 95,
        "Shooting": 82,
        "Passing": 81,
        "Dribbling": 90,
        "Defending": 29,
        "Physical": 68
      }
    },
    {
      "id": 2,
      "name": "Jude Bellingham",
      "club": "Real Madrid",
      "nationality": "England",
      "position": "Central Midfielder",
      "statistics": {
        "Overall": 87,
        "Pace": 82,
        "Shooting": 84,
        "Passing": 85,
        "Dribbling": 88,
        "Defending": 78,
        "Physical": 82
      }
    },
    {
      "id": 3,
      "name": "Kylian Mbappé",
      "club": "Real Madrid",
      "nationality": "France",
      "position": "Striker",
      "statistics": {
        "Overall": 91,
        "Pace": 97,
        "Shooting": 90,
        "Passing": 80,
        "Dribbling": 92,
        "Defending": 36,
        "Physical": 78
      }
    },
    {
      "id": 4,
      "name": "Federico Valverde",
      "club": "Real Madrid",
      "nationality": "Uruguay",
      "position": "Central Midfielder",
      "statistics": {
        "Overall": 88,
        "Pace": 88,
        "Shooting": 82,
        "Passing": 84,
        "Dribbling": 84,
        "Defending": 80,
        "Physical": 82
      }
    },
    {
      "id": 5,
      "name": "Rodrygo",
      "club": "Real Madrid",
      "nationality": "Brazil",
      "position": "Right Winger",
      "statistics": {
        "Overall": 85,
        "Pace": 88,
        "Shooting": 81,
        "Passing": 79,
        "Dribbling": 86,
        "Defending": 31,
        "Physical": 60
      }
    },
    {
      "id": 6,
      "name": "Éder Militão",
      "club": "Real Madrid",
      "nationality": "Brazil",
      "position": "Center Back",
      "statistics": {
        "Overall": 86,
        "Pace": 85,
        "Shooting": 50,
        "Passing": 70,
        "Dribbling": 71,
        "Defending": 86,
        "Physical": 82
      }
    },
    {
      "id": 7,
      "name": "Aurélien Tchouaméni",
      "club": "Real Madrid",
      "nationality": "France",
      "position": "Defensive Midfielder",
      "statistics": {
        "Overall": 84,
        "Pace": 73,
        "Shooting": 70,
        "Passing": 79,
        "Dribbling": 78,
        "Defending": 81,
        "Physical": 82
      }
    },
    {
      "id": 8,
      "name": "Eduardo Camavinga",
      "club": "Real Madrid",
      "nationality": "France",
      "position": "Central Midfielder",
      "statistics": {
        "Overall": 82,
        "Pace": 79,
        "Shooting": 65,
        "Passing": 80,
        "Dribbling": 82,
        "Defending": 75,
        "Physical": 78
      }
    },
    {
      "id": 9,
      "name": "Antonio Rüdiger",
      "club": "Real Madrid",
      "nationality": "Germany",
      "position": "Center Back",
      "statistics": {
        "Overall": 85,
        "Pace": 82,
        "Shooting": 43,
        "Passing": 71,
        "Dribbling": 67,
        "Defending": 84,
        "Physical": 86
      }
    },
    {
      "id": 10,
      "name": "Dani Carvajal",
      "club": "Real Madrid",
      "nationality": "Spain",
      "position": "Right Back",
      "statistics": {
        "Overall": 84,
        "Pace": 78,
        "Shooting": 46,
        "Passing": 78,
        "Dribbling": 79,
        "Defending": 81,
        "Physical": 79
      }
    },
    {
      "id": 11,
      "name": "Thibaut Courtois",
      "club": "Real Madrid",
      "nationality": "Belgium",
      "position": "Goalkeeper",
      "statistics": {
        "Overall": 90,
        "Pace": 46,
        "Shooting": 35,
        "Passing": 75,
        "Dribbling": 55,
        "Defending": 20,
        "Physical": 78
      }
    },
    {
      "id": 12,
      "name": "Erling Haaland",
      "club": "Manchester City",
      "nationality": "Norway",
      "position": "Striker",
      "statistics": {
        "Overall": 91,
        "Pace": 89,
        "Shooting": 93,
        "Passing": 67,
        "Dribbling": 79,
        "Defending": 45,
        "Physical": 88
      }
    },
    {
      "id": 13,
      "name": "Kevin De Bruyne",
      "club": "Manchester City",
      "nationality": "Belgium",
      "position": "Central Midfielder",
      "statistics": {
        "Overall": 91,
        "Pace": 72,
        "Shooting": 85,
        "Passing": 94,
        "Dribbling": 87,
        "Defending": 65,
        "Physical": 78
      }
    },
    {
      "id": 14,
      "name": "Phil Foden",
      "club": "Manchester City",
      "nationality": "England",
      "position": "Right Winger",
      "statistics": {
        "Overall": 86,
        "Pace": 84,
        "Shooting": 80,
        "Passing": 82,
        "Dribbling": 89,
        "Defending": 55,
        "Physical": 62
      }
    },
    {
      "id": 15,
      "name": "Rodri",
      "club": "Manchester City",
      "nationality": "Spain",
      "position": "Defensive Midfielder",
      "statistics": {
        "Overall": 89,
        "Pace": 58,
        "Shooting": 73,
        "Passing": 86,
        "Dribbling": 79,
        "Defending": 85,
        "Physical": 84
      }
    },
    {
      "id": 16,
      "name": "Rúben Dias",
      "club": "Manchester City",
      "nationality": "Portugal",
      "position": "Center Back",
      "statistics": {
        "Overall": 89,
        "Pace": 62,
        "Shooting": 39,
        "Passing": 66,
        "Dribbling": 68,
        "Defending": 89,
        "Physical": 87
      }
    },
    {
      "id": 17,
      "name": "Bernardo Silva",
      "club": "Manchester City",
      "nationality": "Portugal",
      "position": "Central Midfielder",
      "statistics": {
        "Overall": 88,
        "Pace": 69,
        "Shooting": 78,
        "Passing": 86,
        "Dribbling": 92,
        "Defending": 63,
        "Physical": 68
      }
    },
    {
      "id": 18,
      "name": "Ederson",
      "club": "Manchester City",
      "nationality": "Brazil",
      "position": "Goalkeeper",
      "statistics": {
        "Overall": 88,
        "Pace": 64,
        "Shooting": 29,
        "Passing": 93,
        "Dribbling": 60,
        "Defending": 18,
        "Physical": 70
      }
    },
    {
      "id": 19,
      "name": "Josko Gvardiol",
      "club": "Manchester City",
      "nationality": "Croatia",
      "position": "Left Back",
      "statistics": {
        "Overall": 83,
        "Pace": 78,
        "Shooting": 54,
        "Passing": 75,
        "Dribbling": 76,
        "Defending": 82,
        "Physical": 84
      }
    },
    {
      "id": 20,
      "name": "Kyle Walker",
      "club": "Manchester City",
      "nationality": "England",
      "position": "Right Back",
      "statistics": {
        "Overall": 84,
        "Pace": 89,
        "Shooting": 63,
        "Passing": 77,
        "Dribbling": 78,
        "Defending": 80,
        "Physical": 82
      }
    },
    {
      "id": 21,
      "name": "John Stones",
      "club": "Manchester City",
      "nationality": "England",
      "position": "Center Back",
      "statistics": {
        "Overall": 85,
        "Pace": 72,
        "Shooting": 54,
        "Passing": 80,
        "Dribbling": 81,
        "Defending": 84,
        "Physical": 78
      }
    },
    {
      "id": 22,
      "name": "Bukayo Saka",
      "club": "Arsenal",
      "nationality": "England",
      "position": "Right Winger",
      "statistics": {
        "Overall": 86,
        "Pace": 85,
        "Shooting": 81,
        "Passing": 81,
        "Dribbling": 87,
        "Defending": 65,
        "Physical": 75
      }
    },
    {
      "id": 23,
      "name": "Martin Ødegaard",
      "club": "Arsenal",
      "nationality": "Norway",
      "position": "Attacking Midfielder",
      "statistics": {
        "Overall": 87,
        "Pace": 74,
        "Shooting": 78,
        "Passing": 89,
        "Dribbling": 87,
        "Defending": 60,
        "Physical": 67
      }
    },
    {
      "id": 24,
      "name": "Declan Rice",
      "club": "Arsenal",
      "nationality": "England",
      "position": "Defensive Midfielder",
      "statistics": {
        "Overall": 86,
        "Pace": 72,
        "Shooting": 73,
        "Passing": 82,
        "Dribbling": 79,
        "Defending": 83,
        "Physical": 84
      }
    },
    {
      "id": 25,
      "name": "William Saliba",
      "club": "Arsenal",
      "nationality": "France",
      "position": "Center Back",
      "statistics": {
        "Overall": 84,
        "Pace": 82,
        "Shooting": 40,
        "Passing": 73,
        "Dribbling": 72,
        "Defending": 84,
        "Physical": 82
      }
    },
    {
      "id": 26,
      "name": "Gabriel Magalhães",
      "club": "Arsenal",
      "nationality": "Brazil",
      "position": "Center Back",
      "statistics": {
        "Overall": 84,
        "Pace": 68,
        "Shooting": 42,
        "Passing": 69,
        "Dribbling": 65,
        "Defending": 85,
        "Physical": 84
      }
    },
    {
      "id": 27,
      "name": "Gabriel Martinelli",
      "club": "Arsenal",
      "nationality": "Brazil",
      "position": "Left Winger",
      "statistics": {
        "Overall": 84,
        "Pace": 89,
        "Shooting": 78,
        "Passing": 75,
        "Dribbling": 85,
        "Defending": 55,
        "Physical": 70
      }
    },
    {
      "id": 28,
      "name": "David Raya",
      "club": "Arsenal",
      "nationality": "Spain",
      "position": "Goalkeeper",
      "statistics": {
        "Overall": 82,
        "Pace": 45,
        "Shooting": 25,
        "Passing": 84,
        "Dribbling": 50,
        "Defending": 18,
        "Physical": 62
      }
    },
    {
      "id": 29,
      "name": "Ben White",
      "club": "Arsenal",
      "nationality": "England",
      "position": "Right Back",
      "statistics": {
        "Overall": 83,
        "Pace": 76,
        "Shooting": 52,
        "Passing": 78,
        "Dribbling": 77,
        "Defending": 82,
        "Physical": 76
      }
    },
    {
      "id": 30,
      "name": "Kai Havertz",
      "club": "Arsenal",
      "nationality": "Germany",
      "position": "Striker",
      "statistics": {
        "Overall": 83,
        "Pace": 78,
        "Shooting": 79,
        "Passing": 81,
        "Dribbling": 84,
        "Defending": 52,
        "Physical": 74
      }
    },
    {
      "id": 31,
      "name": "Leandro Trossard",
      "club": "Arsenal",
      "nationality": "Belgium",
      "position": "Left Winger",
      "statistics": {
        "Overall": 82,
        "Pace": 79,
        "Shooting": 80,
        "Passing": 81,
        "Dribbling": 84,
        "Defending": 50,
        "Physical": 65
      }
    },
    {
      "id": 32,
      "name": "Harry Kane",
      "club": "Bayern Munich",
      "nationality": "England",
      "position": "Striker",
      "statistics": {
        "Overall": 90,
        "Pace": 69,
        "Shooting": 93,
        "Passing": 84,
        "Dribbling": 83,
        "Defending": 49,
        "Physical": 83
      }
    },
    {
      "id": 33,
      "name": "Jamal Musiala",
      "club": "Bayern Munich",
      "nationality": "Germany",
      "position": "Attacking Midfielder",
      "statistics": {
        "Overall": 86,
        "Pace": 85,
        "Shooting": 75,
        "Passing": 79,
        "Dribbling": 91,
        "Defending": 62,
        "Physical": 60
      }
    },
    {
      "id": 34,
      "name": "Joshua Kimmich",
      "club": "Bayern Munich",
      "nationality": "Germany",
      "position": "Defensive Midfielder",
      "statistics": {
        "Overall": 88,
        "Pace": 70,
        "Shooting": 74,
        "Passing": 88,
        "Dribbling": 83,
        "Defending": 82,
        "Physical": 78
      }
    },
    {
      "id": 35,
      "name": "Alphonso Davies",
      "club": "Bayern Munich",
      "nationality": "Canada",
      "position": "Left Back",
      "statistics": {
        "Overall": 84,
        "Pace": 95,
        "Shooting": 68,
        "Passing": 77,
        "Dribbling": 84,
        "Defending": 76,
        "Physical": 77
      }
    },
    {
      "id": 36,
      "name": "Leroy Sané",
      "club": "Bayern Munich",
      "nationality": "Germany",
      "position": "Right Winger",
      "statistics": {
        "Overall": 85,
        "Pace": 91,
        "Shooting": 81,
        "Passing": 80,
        "Dribbling": 86,
        "Defending": 42,
        "Physical": 64
      }
    },
    {
      "id": 37,
      "name": "Manuel Neuer",
      "club": "Bayern Munich",
      "nationality": "Germany",
      "position": "Goalkeeper",
      "statistics": {
        "Overall": 87,
        "Pace": 54,
        "Shooting": 25,
        "Passing": 90,
        "Dribbling": 60,
        "Defending": 20,
        "Physical": 75
      }
    },
    {
      "id": 38,
      "name": "Dayot Upamecano",
      "club": "Bayern Munich",
      "nationality": "France",
      "position": "Center Back",
      "statistics": {
        "Overall": 83,
        "Pace": 82,
        "Shooting": 43,
        "Passing": 67,
        "Dribbling": 70,
        "Defending": 83,
        "Physical": 82
      }
    },
    {
      "id": 39,
      "name": "Serge Gnabry",
      "club": "Bayern Munich",
      "nationality": "Germany",
      "position": "Right Winger",
      "statistics": {
        "Overall": 84,
        "Pace": 84,
        "Shooting": 84,
        "Passing": 79,
        "Dribbling": 85,
        "Defending": 43,
        "Physical": 69
      }
    },
    {
      "id": 40,
      "name": "Leon Goretzka",
      "club": "Bayern Munich",
      "nationality": "Germany",
      "position": "Central Midfielder",
      "statistics": {
        "Overall": 85,
        "Pace": 78,
        "Shooting": 82,
        "Passing": 82,
        "Dribbling": 81,
        "Defending": 80,
        "Physical": 86
      }
    },
    {
      "id": 41,
      "name": "Kim Min-jae",
      "club": "Bayern Munich",
      "nationality": "Korea Republic",
      "position": "Center Back",
      "statistics": {
        "Overall": 84,
        "Pace": 80,
        "Shooting": 34,
        "Passing": 64,
        "Dribbling": 65,
        "Defending": 85,
        "Physical": 84
      }
    },
    {
      "id": 42,
      "name": "Lamine Yamal",
      "club": "FC Barcelona",
      "nationality": "Spain",
      "position": "Right Winger",
      "statistics": {
        "Overall": 84,
        "Pace": 87,
        "Shooting": 77,
        "Passing": 80,
        "Dribbling": 88,
        "Defending": 40,
        "Physical": 58
      }
    },
    {
      "id": 43,
      "name": "Pedri",
      "club": "FC Barcelona",
      "nationality": "Spain",
      "position": "Central Midfielder",
      "statistics": {
        "Overall": 86,
        "Pace": 77,
        "Shooting": 69,
        "Passing": 88,
        "Dribbling": 89,
        "Defending": 68,
        "Physical": 65
      }
    },
    {
      "id": 44,
      "name": "Gavi",
      "club": "FC Barcelona",
      "nationality": "Spain",
      "position": "Central Midfielder",
      "statistics": {
        "Overall": 83,
        "Pace": 76,
        "Shooting": 68,
        "Passing": 81,
        "Dribbling": 85,
        "Defending": 75,
        "Physical": 79
      }
    },
    {
      "id": 45,
      "name": "Robert Lewandowski",
      "club": "FC Barcelona",
      "nationality": "Poland",
      "position": "Striker",
      "statistics": {
        "Overall": 89,
        "Pace": 75,
        "Shooting": 91,
        "Passing": 80,
        "Dribbling": 85,
        "Defending": 44,
        "Physical": 83
      }
    },
    {
      "id": 46,
      "name": "Ronald Araujo",
      "club": "FC Barcelona",
      "nationality": "Uruguay",
      "position": "Center Back",
      "statistics": {
        "Overall": 86,
        "Pace": 82,
        "Shooting": 51,
        "Passing": 65,
        "Dribbling": 65,
        "Defending": 86,
        "Physical": 85
      }
    },
    {
      "id": 47,
      "name": "Marc-André ter Stegen",
      "club": "FC Barcelona",
      "nationality": "Germany",
      "position": "Goalkeeper",
      "statistics": {
        "Overall": 89,
        "Pace": 46,
        "Shooting": 20,
        "Passing": 88,
        "Dribbling": 50,
        "Defending": 15,
        "Physical": 70
      }
    },
    {
      "id": 48,
      "name": "Frenkie de Jong",
      "club": "FC Barcelona",
      "nationality": "Netherlands",
      "position": "Central Midfielder",
      "statistics": {
        "Overall": 87,
        "Pace": 82,
        "Shooting": 70,
        "Passing": 86,
        "Dribbling": 88,
        "Defending": 77,
        "Physical": 78
      }
    },
    {
      "id": 49,
      "name": "Jules Koundé",
      "club": "FC Barcelona",
      "nationality": "France",
      "position": "Right Back",
      "statistics": {
        "Overall": 85,
        "Pace": 84,
        "Shooting": 45,
        "Passing": 76,
        "Dribbling": 78,
        "Defending": 85,
        "Physical": 79
      }
    },
    {
      "id": 50,
      "name": "Raphinha",
      "club": "FC Barcelona",
      "nationality": "Brazil",
      "position": "Right Winger",
      "statistics": {
        "Overall": 84,
        "Pace": 90,
        "Shooting": 80,
        "Passing": 81,
        "Dribbling": 85,
        "Defending": 55,
        "Physical": 71
      }
    }
  ];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
  return database.find(player => player.id === id);
};

export const insertPlayer = async (player: PlayerModel): Promise<PlayerModel> => {
  database.push(player);
  return player;
};
export const deleteOnePlayer = async (id: number) => {

  const index = database.findIndex(p => p.id === id)

  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }
  return false;

};

export const findAndModifyPlayer = async (id: number, statistics: StatisticsModel) => {

  const playerIndex = database.findIndex(player => player.id === id);

  if (playerIndex !== -1) {
    database[playerIndex].statistics = statistics;
  }

  return database[playerIndex];

}