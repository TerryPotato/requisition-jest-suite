const {
  calculateTotalCost,
  validateItemAvailability,
  saveRequisition,
  notifyFinanceTeam
} = require('../src/sut/requisition');

const sampleReq = require('./fixtures/sampleRequisition.json');
const inventory = require('./fixtures/mockInventory.json');
const MockDatabase = require('../helpers/mockDatabase');

describe('Requisition basic flows', () => {
  let db;
  let notifier;
  let requisition;

  beforeEach(() => {
    db = new MockDatabase();
    notifier = { send: jest.fn(() => true) };
    requisition = JSON.parse(JSON.stringify(sampleReq));
  });

  afterEach(() => {
    db.clear();
    jest.clearAllMocks();
  });

  // calculateTotalCost(items)
  test('calculateTotalCost sums price*quantity for all items', () => {
    // Arrange
    const items = requisition.items;
    // Act
    const total = calculateTotalCost(items);
    // Assert
    expect(total).toBe(20600);
    expect(total).toEqual(20600);
  });

  test('calculateTotalCost returns 0 with invalid input', () => {
    // Arrange
    const items = null;
    // Act
    const total = calculateTotalCost(items);
    // Assert
    expect(total).toBe(0);
  });

  // validateItemAvailability(itemId, inv)
  test('validateItemAvailability returns true when stock > 0', () => {
    // Arrange
    const id = 1; // Laptop
    // Act
    const available = validateItemAvailability(id, inventory);
    // Assert
    expect(available).toBe(true);
  });

  test('validateItemAvailability returns false when stock = 0', () => {
    // Arrange
    const id = 2; // Mouse
    // Act
    const available = validateItemAvailability(id, inventory);
    // Assert
    expect(available).toBe(false);
  });

  test('validateItemAvailability returns false with bad inventory', () => {
    // Arrange
    const id = 1;
    // Act
    const available = validateItemAvailability(id, null);
    // Assert
    expect(available).toBe(false);
  });

  // saveRequisition(requisition, db)
  test('saveRequisition stores the requisition in DB', () => {
    // Arrange
    // Act
    const ok = saveRequisition(requisition, db);
    // Assert
    expect(ok).toBe(true);
    expect(db.getAll()).toHaveLength(1);
    expect(db.getAll()[0]).toMatchObject({ id: 'REQ-001', total: 20600 });
  });

  test('saveRequisition throws if DB is not provided', () => {
    // Arrange
    const badDb = null;
    // Act + Assert
    expect(() => saveRequisition(requisition, badDb)).toThrow('Database not provided');
  });

  // notifyFinanceTeam(requisition, notif)
  test('notifyFinanceTeam calls notifier.send with proper payload', () => {
    // Arrange
    // Act
    const result = notifyFinanceTeam(requisition, notifier);
    // Assert
    expect(result).toBe(true);
    expect(notifier.send).toHaveBeenCalledTimes(1);
    expect(notifier.send).toHaveBeenCalledWith({
      type: 'FINANCE_NOTICE',
      payload: { id: 'REQ-001', total: 20600, approved: false }
    });
  });

  test('notifyFinanceTeam throws if notifier missing', () => {
    // Arrange
    // Act + Assert
    expect(() => notifyFinanceTeam(requisition, null)).toThrow('Notifier not provided');
  });
});
