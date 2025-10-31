import { IsOptional, IsBoolean } from 'class-validator';

export class SettingsDto {
  @IsOptional()
  @IsBoolean()
  uploadOverWifiOnly?: boolean;

  @IsOptional()
  @IsBoolean()
  autoRecordEnabled?: boolean;
}

