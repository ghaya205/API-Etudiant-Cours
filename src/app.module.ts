import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EtudiantModule } from './etudiant/etudiant.module';
import { CoursModule } from './cours/cours.module';
import { CourModule } from './cour/cour.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'root', // <-- mot de passe PostgreSQL
      database: 'etudiant_cours',
      autoLoadEntities: true,
      synchronize: true, // dev uniquement
    }),
    EtudiantModule,
    CoursModule,
    CourModule,
  ],
})
export class AppModule {}
