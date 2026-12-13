export type StaffRoleName = "admin" | "manager" | "agent" | "viewer";

export type EnquiryStatus = "new" | "in_progress" | "resolved" | "spam";
export type PartnerEnquiryStatus =
  | "new"
  | "reviewing"
  | "approved"
  | "rejected"
  | "spam";
export type PartnershipType = "lender" | "broker" | "aggregator" | "other";
export type PartnerStatus = "pending" | "active" | "suspended" | "inactive";
export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "converted"
  | "lost"
  | "spam";
export type LeadPriority = "low" | "medium" | "high";
export type ActivityType =
  | "note"
  | "call"
  | "email"
  | "status_change"
  | "assignment"
  | "system";
export type ContentStatus = "draft" | "published" | "archived";

export interface Role {
  id: string;
  name: StaffRoleName;
  description: string | null;
  permissions: string[];
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role_id: string | null;
  is_active: boolean;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
  roles?: Pick<Role, "id" | "name" | "permissions"> | null;
}

export interface ContactEnquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: EnquiryStatus;
  source: string;
  ip_hash: string | null;
  user_agent: string | null;
  metadata: Record<string, unknown>;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
}

export interface FinancePartnerEnquiry {
  id: string;
  company_name: string;
  contact_name: string;
  email: string;
  phone: string;
  website: string | null;
  partnership_type: PartnershipType;
  annual_volume: string | null;
  countries: string[];
  message: string | null;
  status: PartnerEnquiryStatus;
  ip_hash: string | null;
  user_agent: string | null;
  metadata: Record<string, unknown>;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface BrokerPartner {
  id: string;
  company_name: string;
  contact_name: string;
  email: string;
  phone: string | null;
  website: string | null;
  license_number: string | null;
  countries: string[];
  status: PartnerStatus;
  notes: string | null;
  enquiry_id: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface CustomerLead {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  country: string | null;
  product_interest: string | null;
  loan_amount_range: string | null;
  status: LeadStatus;
  priority: LeadPriority;
  source: string;
  assigned_partner_id: string | null;
  assigned_to: string | null;
  notes: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface LeadActivity {
  id: string;
  lead_id: string;
  activity_type: ActivityType;
  summary: string;
  details: Record<string, unknown>;
  created_by: string | null;
  created_at: string;
}

export interface WebsiteContent {
  id: string;
  slug: string;
  title: string;
  content: Record<string, unknown>;
  status: ContentStatus;
  published_at: string | null;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface ActivityLog {
  id: string;
  actor_id: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  ip_hash: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface PaginatedResult<T> {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export const STAFF_ROLES: StaffRoleName[] = [
  "admin",
  "manager",
  "agent",
];
