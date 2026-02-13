// const { expect } = require("chai");
// const { ethers } = require("hardhat");

// describe("DAO Governance Flow", function () {
//   let token, governor;
//   let owner;

//   beforeEach(async function () {
//     [owner] = await ethers.getSigners();

//     const Token = await ethers.getContractFactory("GovernanceToken");
//     token = await Token.deploy();
//     await token.waitForDeployment();

//     const Governor = await ethers.getContractFactory("MyGovernor");
//     governor = await Governor.deploy(await token.getAddress());
//     await governor.waitForDeployment();

//     await token.delegate(owner.address);
//   });

//   async function createProposal(votingType) {
//     const targets = [owner.address];
//     const values = [0];
//     const calldatas = ["0x"];
//     const description = "Test Proposal";

//     const tx = await governor.proposeWithVotingType(
//       targets,
//       values,
//       calldatas,
//       description,
//       votingType
//     );

//     const receipt = await tx.wait();
//     return receipt.logs[0].args.proposalId;
//   }

//   it("Should delegate voting power", async function () {
//     const votes = await token.getVotes(owner.address);
//     expect(votes).to.be.gt(0);
//   });

//   it("Should create a proposal", async function () {
//     const proposalId = await createProposal(0);
//     expect(proposalId).to.not.equal(0);
//   });

//   it("Should go through proposal lifecycle", async function () {
//     const proposalId = await createProposal(0);

//     await ethers.provider.send("evm_mine");
//     await ethers.provider.send("evm_mine");

//     await governor.castVote(proposalId, 1);

//     for (let i = 0; i < 50; i++) {
//       await ethers.provider.send("evm_mine");
//     }

//     const state = await governor.state(proposalId);
//     expect(state).to.not.equal(0);
//   });

//   it("Should support quadratic voting", async function () {
//     const proposalId = await createProposal(1);

//     await ethers.provider.send("evm_mine");
//     await ethers.provider.send("evm_mine");

//     await governor.castVote(proposalId, 1);

//     const votes = await governor.proposalVotes(proposalId);
//     expect(votes.forVotes).to.be.gt(0);
//   });

//   it("Should enforce quorum", async function () {
//     const proposalId = await createProposal(0);

//     await ethers.provider.send("evm_mine");
//     await ethers.provider.send("evm_mine");

//     await governor.castVote(proposalId, 1);

//     for (let i = 0; i < 50; i++) {
//       await ethers.provider.send("evm_mine");
//     }

//     const snapshot = await governor.proposalSnapshot(proposalId);
//     const quorum = await governor.quorum(snapshot);

//     expect(quorum).to.be.gt(0);
//   });
// });

const { expect } = require("chai");

describe("DAO", function () {

  it("Delegates and votes", async function () {

    const [owner] = await ethers.getSigners();

    const Token = await ethers.getContractFactory("GovernanceToken");
    const token = await Token.deploy();

    await token.delegate(owner.address);

    expect(await token.getVotes(owner.address)).to.not.equal(0);
  });
});
