// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/governance/Governor.sol";
import "@openzeppelin/contracts/governance/extensions/GovernorVotes.sol";
import "@openzeppelin/contracts/governance/extensions/GovernorVotesQuorumFraction.sol";
import "@openzeppelin/contracts/governance/extensions/GovernorCountingSimple.sol";

contract MyGovernor is
    Governor,
    GovernorVotes,
    GovernorVotesQuorumFraction,
    GovernorCountingSimple
{
    enum VotingType {
        Standard,
        Quadratic
    }

    mapping(uint256 => VotingType) public proposalVotingType;

    constructor(IVotes _token)
        Governor("MyGovernor")
        GovernorVotes(_token)
        GovernorVotesQuorumFraction(4)
    {}

    function votingDelay() public pure override returns (uint256) {
        return 1;
    }

    function votingPeriod() public pure override returns (uint256) {
        return 45818;
    }

    function proposalThreshold() public pure override returns (uint256) {
        return 0;
    }

    function quorum(uint256 blockNumber)
        public
        view
        override(IGovernor, GovernorVotesQuorumFraction)
        returns (uint256)
    {
        return super.quorum(blockNumber);
    }

    function proposeWithType(
        address[] memory targets,
        uint256[] memory values,
        bytes[] memory calldatas,
        string memory description,
        VotingType vtype
    ) public returns (uint256) {
        uint256 id = propose(targets, values, calldatas, description);
        proposalVotingType[id] = vtype;
        return id;
    }

    // OZ 4.9 _countVote HAS 5 PARAMETERS

    function _countVote(
        uint256 proposalId,
        address account,
        uint8 support,
        uint256 weight,
        bytes memory /*params*/
    ) internal override(Governor, GovernorCountingSimple) {
        VotingType vtype = proposalVotingType[proposalId];

        if (vtype == VotingType.Quadratic) {
            uint256 sqrtVotes = _sqrt(weight);
            super._countVote(proposalId, account, support, sqrtVotes, "");
        } else {
            super._countVote(proposalId, account, support, weight, "");
        }
    }

    function _sqrt(uint256 x) internal pure returns (uint256 y) {
        uint256 z = (x + 1) / 2;
        y = x;
        while (z < y) {
            y = z;
            z = (x / z + z) / 2;
        }
    }
}
