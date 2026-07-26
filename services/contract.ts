import { BrowserProvider, Contract, JsonRpcProvider } from "ethers";
import { CONTRACT_ABI, CONTRACT_ADDRESS, RPC_URL } from "@/lib/contractConfig";

declare global {
  interface Window {
    ethereum?: any;
  }
}

let cachedReadProvider: JsonRpcProvider | null = null;

export function getReadProvider() {
  if (!cachedReadProvider) {
    cachedReadProvider = new JsonRpcProvider(RPC_URL);
  }
  return cachedReadProvider;
}

export async function getBrowserProvider() {
  if (!window.ethereum) throw new Error("MetaMask not found");
  return new BrowserProvider(window.ethereum);
}

export async function getSignerContract() {
  const provider = await getBrowserProvider();
  const signer = await provider.getSigner();
  return new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
}

export function getReadContract() {
  return new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, getReadProvider());
}

export async function connectWallet(): Promise<string> {
  const provider = await getBrowserProvider();

  // Force MetaMask to show the account picker every time, instead of
  // silently reusing whatever account it last granted access to.
  try {
    await provider.send("wallet_requestPermissions", [{ eth_accounts: {} }]);
  } catch {
    // Some wallets (or a user dismissing the permission dialog) can throw here;
    // fall back to the normal request below either way.
  }

  const accounts: string[] = await provider.send("eth_requestAccounts", []);
  return accounts[0];
}

export async function fetchRole(address: string): Promise<number> {
  const contract = getReadContract();
  const role = await contract.getRole(address);
  return Number(role);
}

export async function fetchPatient(address: string) {
  const contract = getReadContract();
  return contract.getPatient(address);
}

export async function fetchPatientRecords(address: string) {
  const contract = getReadContract();
  return contract.getPatientRecords(address);
}

export async function fetchAllPatients(): Promise<string[]> {
  const contract = getReadContract();
  return contract.getAllPatients();
}

export async function registerPatient(params: {
  wallet: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  allergies: string;
  emergencyContact: string;
}) {
  const contract = await getSignerContract();
  const tx = await contract.registerPatient(
    params.wallet,
    params.name,
    params.age,
    params.gender,
    params.bloodGroup,
    params.allergies,
    params.emergencyContact
  );
  return tx.wait();
}

export async function assignDoctor(patientWallet: string, doctorWallet: string) {
  const contract = await getSignerContract();
  const tx = await contract.assignDoctor(patientWallet, doctorWallet);
  return tx.wait();
}

export async function addMedicalRecord(patientWallet: string, cid: string, recordType: string) {
  const contract = await getSignerContract();
  const tx = await contract.addMedicalRecord(patientWallet, cid, recordType);
  return tx.wait();
}
