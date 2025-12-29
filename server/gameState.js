const gameState = {
  players: {}, // player id and stuff
  chatLog: [], // id, message, and timestamps
  arenaWidth: 50,
  arenaHeight: 50,

  getState() {
    return {
      players: this.players,
      chatLog: this.chatLog,
    };
  },

  setArenaSize(width, height) {
    this.arenaWidth = width;
    this.arenaHeight = height;
  },

  addPlayer(id) {
    const startPosition = this._getRandomPosition();
    const player = {
      id,
      x: startPosition.x,
      y: startPosition.y,
      avatar: this._getRandomAvatar(),
    };
    this.players[id] = player;
    return player;
  },

  removePlayer(id) {
    delete this.players[id];
  },

  updatePlayerPosition(id, dx, dy) {
    const player = this.players[id];
    if (!player) return;
    player.x += dx;
    player.y += dy;
    this._clampPosition(player);
  },

  addChatMessage(id, message) {
    const entry = {
      id,
      message: String(message).slice(0, 200),
      timestamp: Date.now(),
    };
    this.chatLog.push(entry);
    if (this.chatLog.length > 100) this.chatLog.shift(); // Keep last 100 messages
    return entry;
  },

  _getRandomPosition() {
    return {
      x: Math.floor(Math.random() * this.arenaWidth),
      y: Math.floor(Math.random() * this.arenaHeight),
    };
  },

  _getRandomAvatar() {
    const avatars = ["avatar1.png", "avatar2.png", "avatar3.png"];
    return avatars[Math.floor(Math.random() * avatars.length)];
  },

  _clampPosition(player) {
    player.x = Math.max(0, Math.min(player.x, this.arenaWidth));
    player.y = Math.max(0, Math.min(player.y, this.arenaHeight));
  },
};

export default gameState;
