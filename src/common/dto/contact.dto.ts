import { IsString, IsOptional, IsBoolean, IsNumber, Min } from 'class-validator';

export class ContactDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsString()
  name: string;

  @IsString()
  phoneNumber: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsNumber()
  lastSyncTime?: number;

  @IsOptional()
  @IsBoolean()
  isDeleted?: boolean;
}

