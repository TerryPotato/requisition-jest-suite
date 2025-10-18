const { approveRequisition } = require('../src/sut/requisition');

describe('approveRequisition()', () => {
  test('approves when budget is sufficient', () => {
    // Arrange
    const req = { id: 'REQ-100', total: 5000, approved: false };
    const budget = 6000;

    // Act
    const result = approveRequisition(req, budget);

    // Assert
    expect(result.approved).toBe(true);
    expect(result.approvalReason).toBe('Sufficient budget');
  });

  test('denies when budget is insufficient', () => {
    // Arrange
    const req = { id: 'REQ-101', total: 8000, approved: false };
    const budget = 2000;

    // Act
    const result = approveRequisition(req, budget);

    // Assert
    expect(result.approved).toBe(false);
    expect(result.approvalReason).toBe('Insufficient budget');
  });

  test('throws on invalid requisition', () => {
    // Arrange
    const badReq = null;
    // Act + Assert
    expect(() => approveRequisition(badReq, 1000)).toThrow('Invalid requisition');
  });

  test('denies when total <= 0', () => {
    // Arrange
    const req = { id: 'REQ-102', total: 0 };
    const budget = 1000;

    // Act
    const result = approveRequisition(req, budget);

    // Assert
    expect(result.approved).toBe(false);
    expect(result.approvalReason).toBe('Insufficient budget');
  });
});
