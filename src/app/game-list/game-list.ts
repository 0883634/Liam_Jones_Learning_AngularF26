import { Component, computed, inject, signal } from '@angular/core';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { GameCollection } from '../services/game-collection';
import { GameEvent, GameListItem } from '../game-list-item/game-list-item';

@Component({
  selector: 'app-game-list',
  styleUrl: './game-list.css',
  templateUrl: './game-list.html',
  imports: [GameListItem, MatPaginatorModule],
  standalone: true,
})
export class GameList {
  pageIndex = signal(0);
  pageSize = signal(5);
  doGameEvent(event: GameEvent): void {
    this.gameCollection.removeGame(event.id);
  }

  private gameCollection = inject(GameCollection);
  gameList = this.gameCollection.gamesList;
  pagedGames = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    const end = start + this.pageSize();

    return this.gameList().slice(start, end);
  });

  onPage(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }
  //onlineGames = this.gameCollection.onlineGames;
  //onlineGameCount = this.gameCollection.onlineGameCount;
}
