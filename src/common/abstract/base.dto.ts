import { IsBoolean, IsOptional, IsUUID } from 'class-validator';

export abstract class BaseDto {
    @IsOptional()
    @IsUUID()
    id?: string;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;
}
