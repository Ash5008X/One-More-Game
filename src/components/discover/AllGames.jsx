const allGames = [
  { id: 1, title: 'PIXEL KOMBAT', category: 'FIGHTING', img: '/images/game_pixel_kombat.png' },
  { id: 2, title: 'SNAKE ARENA', category: 'ARCADE', img: '/images/game_snake_arena.png' },
  { id: 3, title: 'BYTE CITY 2049', category: 'STRATEGY', img: '/images/game_byte_city.png' },
  { id: 4, title: 'CHECKMATE', category: 'BOARD', img: '/images/game_checkmate.png' },
  { id: 5, title: 'MINESWEEPER PRO', category: 'PUZZLE', img: '/images/game_minesweeper.png' },
  { id: 6, title: 'SUDOKU MASTER', category: 'PUZZLE', img: '/images/game_sudoku.png' },
  { id: 7, title: 'CONNECT FOUR', category: 'BOARD', img: '/images/game_connect_four.png' },
  { id: 8, title: 'NEON CHESS', category: 'STRATEGY', img: '/images/game_thumb_chess.png' },
  { id: 9, title: 'GALACTIC BLASTER', category: 'ARCADE', img: '/images/game_thumb_arcade.png' },
  { id: 10, title: 'BLOCK FUSION', category: 'PUZZLE', img: '/images/game_thumb_puzzle.png' },
  { id: 11, title: 'VELOCITY RUSH', category: 'SPORTS', img: '/images/game_thumb_racing.png' },
  { id: 12, title: 'TOWER SIEGE', category: 'STRATEGY', img: '/images/game_thumb_tower.png' },
  { id: 13, title: 'ARENA CLASH', category: 'FIGHTING', img: '/images/game_pixel_kombat.png' },
  { id: 14, title: 'RETRO SNAKE', category: 'ARCADE', img: '/images/game_snake_arena.png' },
  { id: 15, title: 'CITY BUILDER', category: 'STRATEGY', img: '/images/game_byte_city.png' },
];

/* Split games into rows of 5 */
const chunkArray = (arr, size) => {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

const AllGames = () => {
  const rows = chunkArray(allGames, 5);

  return (
    <section className="discover-all" aria-label="All Games">
      <div className="discover-section__header">
        <h2 className="discover-section__title">ALL GAMES</h2>
      </div>

      <div className="discover-all__rows">
        {rows.map((row, rowIdx) => (
          <div key={rowIdx} className="discover-all__row no-scrollbar">
            {row.map((game) => (
              <article key={game.id} className="discover-all__card brutal-card">
                <img
                  src={game.img}
                  alt={game.title}
                  className="discover-all__card-img"
                />
                <div className="discover-all__card-body">
                  <div className="discover-all__card-top">
                    <h3 className="discover-all__card-title">{game.title}</h3>
                    <div className="discover-all__card-meta">
                      <span className="discover-all__card-category">{game.category}</span>
                    </div>
                  </div>
                  <button className="discover-all__play-btn" aria-label={`Play ${game.title}`}>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                    PLAY
                  </button>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default AllGames;
