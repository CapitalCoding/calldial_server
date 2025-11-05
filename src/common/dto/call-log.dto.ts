import { IsString, IsOptional, IsBoolean, IsNumber, IsEnum, Min } from 'class-validator';

export class CallLogDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsString()
  phoneNumber: string;

  @IsOptional()
  @IsString()
  contactName?: string;

  @IsEnum(['INCOMING', 'OUTGOING', 'MISSED', 'REJECTED'])
  callType: 'INCOMING' | 'OUTGOING' | 'MISSED' | 'REJECTED';

  @IsNumber()
  @Min(0)
  duration: number;

  @IsNumber()
  @Min(0)
  timestamp: number;

  @IsOptional()
  @IsNumber()
  lastSyncTime?: number;

  @IsOptional()
  @IsBoolean()
  interacted?: boolean;

  @IsOptional()
  @IsString()
  interactorName?: string;

  @IsOptional()
  @IsNumber()
  simSlot?: number;
}

