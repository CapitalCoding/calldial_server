import { IsString, IsOptional, IsBoolean, IsNumber, IsEnum, Min } from 'class-validator';

export class SmsDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsString()
  address: string;

  @IsString()
  body: string;

  @IsNumber()
  @Min(0)
  timestamp: number;

  @IsEnum(['SENT', 'RECEIVED'])
  type: 'SENT' | 'RECEIVED';

  @IsOptional()
  @IsNumber()
  lastSyncTime?: number;
}

