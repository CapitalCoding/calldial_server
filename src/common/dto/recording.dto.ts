import { IsString, IsOptional, IsNumber, Min } from 'class-validator';

export class RecordingDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsString()
  fileName: string;

  @IsString()
  fileUrl: string;

  @IsString()
  phoneNumber: string;

  @IsOptional()
  @IsString()
  contactName?: string;

  @IsNumber()
  @Min(0)
  timestamp: number;

  @IsNumber()
  @Min(0)
  duration: number;

  @IsOptional()
  @IsNumber()
  uploadTime?: number;
}

