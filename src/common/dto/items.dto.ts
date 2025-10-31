import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { ContactDto } from './contact.dto';
import { CallLogDto } from './call-log.dto';
import { SmsDto } from './sms.dto';
import { RecordingDto } from './recording.dto';

export class ItemsRequestDto<T> {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => Object)
  items: T[];
}

export class ItemsResponseDto<T> {
  items: T[];
}

// DTOs específicos para cada tipo
export class ContactsSyncRequestDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ContactDto)
  items: ContactDto[];
}

export class CallLogsSyncRequestDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CallLogDto)
  items: CallLogDto[];
}

export class SmsSyncRequestDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SmsDto)
  items: SmsDto[];
}

export class RecordingsSyncRequestDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RecordingDto)
  items: RecordingDto[];
}
