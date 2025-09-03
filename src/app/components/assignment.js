import { dot } from "@polkadot-api/descriptors";
import { createClient } from "polkadot-api";
import { getWsProvider } from "polkadot-api/ws-provider/web";

async function Main() {
  let data = new Map();
  const client = createClient(getWsProvider("wss://rpc.polkadot.io"));
  const typedApi = client.getTypedApi(dot);

  const totalPayout =
    await typedApi.query.Staking.ErasValidatorReward.getValue(1916);
  const entries = await typedApi.query.Staking.ErasRewardPoints.getValue(1916);
  const commission =
    await typedApi.query.Staking.ErasValidatorPrefs.getEntries(1916);
  let stakersOverview =
    await typedApi.query.Staking.ErasStakersOverview.getEntries(1916);

  entries.individual.forEach(([address, rewardPoints]) => {
    data.set(address, { address, rewardPoints });
  });

  commission.forEach((entry) => {
    const address = entry.keyArgs[1];
    if (data.has(address)) {
      const existingData = data.get(address);
      data.set(address, {
        ...existingData,
        commission: entry.value.commission,
      });
    }
  });

  stakersOverview.forEach((entry) => {
    const address = entry.keyArgs[1];
    if (data.has(address)) {
      const existingData = data.get(address);
      data.set(address, {
        ...existingData,
        total: entry.value.total,
        own: entry.value.own,
        nominatorCount: entry.value.nominator_count,
      });
    }
  });

  const totalRewardPoints = entries.total;

  data.forEach((validator, address) => {
    if (validator.total && validator.commission !== undefined) {
      const validatorShare =
        (BigInt(validator.rewardPoints) * totalPayout) /
        BigInt(totalRewardPoints);

      const commissionRate = Number(validator.commission) / 1000000000;
      const commissionAmount =
        (validatorShare * BigInt(Math.floor(commissionRate * 1000000000))) /
        BigInt(1000000000);

      const netRewards = validatorShare - commissionAmount;
      const stakingReturns = Number(netRewards) / Number(validator.total);
      const apy = stakingReturns * 365.24219 * 100;

      data.set(address, { ...validator, apy: apy.toFixed(3) });
    }
  });

  console.log(data);
}

Main();
