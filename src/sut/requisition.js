// 1) calculateTotalCost(items)
// items: [{ price: number, quantity: number }]
function calculateTotalCost(items) {
  if (!Array.isArray(items)) return 0;
  return items.reduce((sum, it) => {
    const price = Number(it?.price) || 0;
    const qty = Number(it?.quantity) || 0;
    return sum + price * qty;
  }, 0);
}

// 2) validateItemAvailability(itemId, inventory)
// inventory: [{ id, stock }]
function validateItemAvailability(itemId, inventory) {
  if (!Array.isArray(inventory)) return false;
  const item = inventory.find(i => i.id === itemId);
  return !!(item && Number(item.stock) > 0);
}

// 3) saveRequisition(requisition, database)
// database: objeto con .save()
function saveRequisition(requisition, database) {
  if (!database || typeof database.save !== 'function') {
    throw new Error('Database not provided');
  }
  return database.save(requisition);
}

// 4) notifyFinanceTeam(requisition)
function notifyFinanceTeam(requisition, notifier) {
  if (!notifier || typeof notifier.send !== 'function') {
    throw new Error('Notifier not provided');
  }
  return notifier.send({
    type: 'FINANCE_NOTICE',
    payload: {
      id: requisition?.id || null,
      total: requisition?.total || 0,
      approved: !!requisition?.approved
    }
  });
}

// 5) approveRequisition(requisition, budget)
// if >= total
function approveRequisition(requisition, budget) {
  if (!requisition || typeof requisition !== 'object') {
    throw new Error('Invalid requisition');
  }
  const total = Number(requisition.total) || 0;
  const available = Number(budget) || 0;

  const approved = available >= total && total > 0;
  return {
    ...requisition,
    approved,
    approvalReason: approved ? 'Sufficient budget' : 'Insufficient budget'
  };
}

module.exports = {
  calculateTotalCost,
  validateItemAvailability,
  saveRequisition,
  notifyFinanceTeam,
  approveRequisition
};
