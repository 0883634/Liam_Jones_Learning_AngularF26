import { Component, effect, inject, signal } from '@angular/core';
import { GameCollection } from '../services/game-collection';
import {GameEvent, GameListItem} from '../game-list-item/game-list-item';


@Component({
  selector: 'app-game-list',
  styleUrl: './game-list.css',
  templateUrl: './game-list.html',
  imports: [GameListItem],
  standalone: true,
})
export class GameList {
  doGameEvent(event: GameEvent): void {
    this.gameCollection.removeGame(event.id);
  }

  private gameCollection = inject(GameCollection);
  gameList = this.gameCollection.gamesList;
  //onlineGames = this.gameCollection.onlineGames;
  //onlineGameCount = this.gameCollection.onlineGameCount;
}
