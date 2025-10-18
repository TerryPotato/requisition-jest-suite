class MockDatabase {
  constructor() {
    this._data = [];
  }
  save(requisition) {
    this._data.push(requisition);
    return true;
  }
  getAll() {
    return this._data;
  }
  clear() {
    this._data = [];
  }
}

module.exports = MockDatabase;
