export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "";
export const RPC_URL = process.env.NEXT_PUBLIC_RPC_URL || "";
export const CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID || 11155111);

export const ROLE = { NONE: 0, PATIENT: 1, DOCTOR: 2, HOSPITAL: 3 } as const;
export type RoleValue = (typeof ROLE)[keyof typeof ROLE];

export const CONTRACT_ABI = [
  "function owner() view returns (address)",
  "function roles(address) view returns (uint8)",
  "function getRole(address user) view returns (uint8)",
  "function grantRole(address user, uint8 role)",
  "function revokeRole(address user)",
  "function registerPatient(address wallet, string name, uint8 age, string gender, string bloodGroup, string allergies, string emergencyContact)",
  "function assignDoctor(address patientWallet, address doctorWallet)",
  "function assignHospital(address patientWallet, address hospitalWallet)",
  "function transferOwnership(address newOwner)",
  "function addMedicalRecord(address patientWallet, string cid, string recordType)",
  "function getPatient(address wallet) view returns (tuple(address wallet, string name, uint8 age, string gender, string bloodGroup, string allergies, string emergencyContact, address doctor, address hospital, uint256 createdAt, bool exists))",
  "function getPatientRecords(address wallet) view returns (tuple(string cid, string recordType, address uploadedBy, uint256 timestamp)[])",
  "function getAllPatients() view returns (address[])",
  "function patientCount() view returns (uint256)",
  "event PatientRegistered(address indexed patient, address indexed hospital)",
  "event DoctorAssigned(address indexed patient, address indexed doctor)",
  "event RecordAdded(address indexed patient, string cid, string recordType)",
] as const;
