
export type AnimalListingStatus =
  | "disponivel"
  | "aguardando_confirmacao"
  | "nao_verificado"
  | "pausado"
  | "adotado"
  | "indisponivel";

export type AdoptionRequestStatus =
  | "pendente"
  | "aguardando_retorno"
  | "em_analise"
  | "aprovada"
  | "recusada"
  | "cancelada"
  | "concluida";

export type AdoptionType =
  | "pelo_aplicativo"
  | "externa";

export interface RuleEvaluationResult {
  success: boolean;
  message: string;
  previousStatus?: AnimalListingStatus;
  newStatus?: AnimalListingStatus;
  action?: string;
}

export interface ListingRuleContext {
  animalId: string;
  currentStatus: AnimalListingStatus;
  lastConfirmedAt: Date | null;
  lastDonorActivityAt: Date | null;
  createdAt: Date;
}