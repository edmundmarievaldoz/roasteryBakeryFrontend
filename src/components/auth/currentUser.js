// Test users, one per role, until real login exists
const testUsers = {
    headRoaster: { userID: 1, firstName: "Daniel", lastName: "Okafor" },
    complianceLead: { userID: 3, firstName: "Priya", lastName: "Sharma" },
};

// Change this one line to log in as someone else
const currentUser = testUsers.headRoaster;

export default currentUser;
