import { Database } from "bun:sqlite";
import { User } from "../../domain/entities/User";
import type { UserRepository } from "../../domain/repositories/UserRepository";
import type { OAuthProvider } from "@login-template/shared";

export class SqliteUserRepository implements UserRepository {
  private db: Database;

  constructor(dbPath: string) {
    this.db = new Database(dbPath, { create: true });
    this.initializeSchema();
  }

  private initializeSchema() {
    this.db
      .query(
        `
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL,
        name TEXT NOT NULL,
        provider TEXT NOT NULL,
        providerId TEXT NOT NULL,
        avatarUrl TEXT,
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL,
        UNIQUE(provider, providerId)
      )
    `,
      )
      .run();
  }

  private mapRowToUser(row: any): User {
    return new User(
      row.id,
      row.email,
      row.name,
      row.provider as OAuthProvider,
      row.providerId,
      row.avatarUrl,
      new Date(row.createdAt),
      new Date(row.updatedAt),
    );
  }

  async findById(id: string): Promise<User | null> {
    const row = this.db
      .query("SELECT * FROM users WHERE id = $id")
      .get({ $id: id });
    return row ? this.mapRowToUser(row) : null;
  }

  async findByProviderId(
    provider: OAuthProvider,
    providerId: string,
  ): Promise<User | null> {
    const row = this.db
      .query(
        "SELECT * FROM users WHERE provider = $provider AND providerId = $providerId",
      )
      .get({
        $provider: provider,
        $providerId: providerId,
      });
    return row ? this.mapRowToUser(row) : null;
  }

  async save(user: User): Promise<void> {
    this.db
      .query(
        `
      INSERT INTO users (id, email, name, provider, providerId, avatarUrl, createdAt, updatedAt)
      VALUES ($id, $email, $name, $provider, $providerId, $avatarUrl, $createdAt, $updatedAt)
    `,
      )
      .run({
        $id: user.id,
        $email: user.email,
        $name: user.name,
        $provider: user.provider,
        $providerId: user.providerId,
        $avatarUrl: user.avatarUrl ?? null,
        $createdAt: user.createdAt.toISOString(),
        $updatedAt: user.updatedAt.toISOString(),
      });
  }

  async update(user: User): Promise<void> {
    this.db
      .query(
        `
      UPDATE users 
      SET name = $name, avatarUrl = $avatarUrl, updatedAt = $updatedAt
      WHERE id = $id
    `,
      )
      .run({
        $name: user.name,
        $avatarUrl: user.avatarUrl ?? null,
        $updatedAt: user.updatedAt.toISOString(),
        $id: user.id,
      });
  }
}
